"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  GraduationCap,
  Info,
  Loader2,
  Maximize2,
  MessageCircle,
  QrCode,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  calculateInvestment,
  ProgramId,
  siteConfig,
  withBasePath,
} from "@/config/siteConfig";
import {
  InscripcionPayload,
  submitInscripcion,
  SubmitResult,
} from "@/lib/submitInscripcion";
import { getStoredLeadSource, trackLeadConversion } from "@/lib/analytics";
import { PeekingGrinch, SantaHat, SnowCapEdge } from "./ChristmasDecor";

const DRAFT_KEY = "flores_inscripcion_borrador_v1";

const dniRegex = /^\d{8,12}$/;
const phoneRegex = /^9\d{8}$/;

const inscripcionSchema = z
  .object({
    programa: z.enum(["preuniversitario", "escolar", "coar"], {
      required_error: "Selecciona un programa para continuar.",
    }),
    // Paso 1: Estudiante
    nombresCompletos: z
      .string()
      .trim()
      .min(5, "Ingresa tus nombres y apellidos completos."),
    dniEstudiante: z
      .string()
      .trim()
      .regex(
        dniRegex,
        "Ingresa 8 dígitos (DNI) o hasta 12 dígitos (carné de extranjería)."
      ),
    fechaNacimiento: z
      .string()
      .min(1, "Selecciona tu fecha de nacimiento."),
    edad: z.string(),
    telefonoEstudiante: z
      .string()
      .trim()
      .regex(
        phoneRegex,
        "El celular debe tener 9 dígitos y empezar con 9."
      ),
    direccionActual: z.string().trim().optional(),
    distrito: z.string().trim().optional(),
    esExalumno: z.enum(["Sí", "No"], {
      required_error: "Indica si estudiaste antes en Academia Flores.",
    }),

    // Paso 2: Datos académicos
    sedePreferencia: z.string().min(1, "Selecciona tu sede de preferencia."),
    colegio: z
      .string()
      .trim()
      .min(3, "Ingresa el nombre de tu colegio."),
    grado: z
      .string()
      .trim()
      .min(1, "Indica tu grado o año de egreso."),
    carreraUniversidad: z.string().optional(),
    areaAcademica: z.string().optional(),
    rindioExamenes: z.enum(["Sí", "No", ""]).optional(),
    promedioRendimiento: z.string().optional(),

    // Paso 3: Apoderado
    apoderadoNombres: z
      .string()
      .trim()
      .min(5, "Ingresa los nombres y apellidos del apoderado."),
    apoderadoDni: z
      .string()
      .trim()
      .regex(
        dniRegex,
        "Ingresa el DNI del apoderado (8 a 12 dígitos)."
      ),
    apoderadoCelular: z
      .string()
      .trim()
      .regex(
        phoneRegex,
        "El celular del apoderado debe tener 9 dígitos y empezar con 9."
      ),
    apoderadoParentesco: z.enum(["Madre", "Padre", "Tutor(a)"], {
      required_error: "Selecciona el parentesco del apoderado.",
    }),

    // Paso 4: Consentimiento
    autorizaContacto: z.boolean().refine((v) => v === true, {
      message: "Debes autorizar el contacto para enviarte tu acceso virtual.",
    }),
    aceptaNormas: z.boolean().refine((v) => v === true, {
      message: "Debes aceptar las normas internas y políticas de inscripción.",
    }),
    aceptaPrivacidad: z.boolean().refine((v) => v === true, {
      message:
        "Debes confirmar que leíste nuestra Política de Privacidad (Ley 29733).",
    }),

    // Honeypot anti-spam
    website: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.programa === "preuniversitario") {
      if (!data.carreraUniversidad || data.carreraUniversidad.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["carreraUniversidad"],
          message: "Indica la carrera y universidad objetivo (ej. UNSCH).",
        });
      }
      if (!data.areaAcademica || data.areaAcademica.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["areaAcademica"],
          message: "Selecciona tu área académica.",
        });
      }
      if (data.rindioExamenes !== "Sí" && data.rindioExamenes !== "No") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["rindioExamenes"],
          message: "Indica si rendiste exámenes o simulacros antes.",
        });
      }
    }

    if (data.programa === "coar") {
      if (
        !data.promedioRendimiento ||
        data.promedioRendimiento.trim().length < 1
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["promedioRendimiento"],
          message: "Indica tu promedio o rendimiento académico actual.",
        });
      }
    }
  });

type FormValues = z.infer<typeof inscripcionSchema>;

const STEPS = [
  { num: 1, label: "Estudiante", icon: User },
  { num: 2, label: "Académicos", icon: BookOpen },
  { num: 3, label: "Apoderado", icon: Users },
  { num: 4, label: "Confirmar", icon: ShieldCheck },
] as const;

function computeAge(dob: string): string {
  if (!dob) return "";
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  if (age < 5 || age > 80) return "";
  return `${age} años`;
}

interface RegistrationFormProps {
  externalProgram: ProgramId | null;
}

export function RegistrationForm({ externalProgram }: RegistrationFormProps) {
  const [step, setStep] = useState<number>(1);
  const [draftRestored, setDraftRestored] = useState(false);
  const [summaryOpenMobile, setSummaryOpenMobile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedYape, setCopiedYape] = useState(false);
  const [qrZoom, setQrZoom] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    result: SubmitResult;
    payload: InscripcionPayload;
  } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(inscripcionSchema),
    mode: "onTouched",
    defaultValues: {
      programa: "preuniversitario",
      nombresCompletos: "",
      dniEstudiante: "",
      fechaNacimiento: "",
      edad: "",
      telefonoEstudiante: "",
      direccionActual: "",
      distrito: "",
      esExalumno: "No",
      sedePreferencia: siteConfig.programs[0].sedes[0],
      colegio: "",
      grado: "",
      carreraUniversidad: "",
      areaAcademica: "",
      rindioExamenes: "",
      promedioRendimiento: "",
      apoderadoNombres: "",
      apoderadoDni: "",
      apoderadoCelular: "",
      apoderadoParentesco: "Madre",
      autorizaContacto: false,
      aceptaNormas: false,
      aceptaPrivacidad: false,
      website: "",
    },
  });

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  const watched = watch();
  const selectedProgram = useMemo(
    () =>
      siteConfig.programs.find((p) => p.id === watched.programa) ??
      siteConfig.programs[0],
    [watched.programa]
  );

  // Sincronizar cuando el usuario elige un programa desde las tarjetas o el mini-test
  useEffect(() => {
    if (!externalProgram) return;
    const prog = siteConfig.programs.find((p) => p.id === externalProgram);
    if (!prog) return;
    setValue("programa", externalProgram, { shouldValidate: true });
    setValue("sedePreferencia", prog.sedes[0]);
    setStep(1);
  }, [externalProgram, setValue]);

  // Restaurar borrador desde localStorage al montar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormValues>;
        if (parsed && typeof parsed === "object") {
          Object.entries(parsed).forEach(([k, v]) => {
            if (v !== undefined && k !== "website") {
              setValue(k as keyof FormValues, v as never);
            }
          });
          setDraftRestored(true);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [setValue]);

  // Guardar borrador automáticamente
  useEffect(() => {
    const subscription = watch((value) => {
      try {
        const { website, ...safe } = value;
        void website;
        localStorage.setItem(DRAFT_KEY, JSON.stringify(safe));
      } catch {
        // ignore storage errors
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  // Calcular edad automáticamente a partir de fecha de nacimiento
  useEffect(() => {
    const calculated = computeAge(watched.fechaNacimiento);
    if (calculated !== watched.edad) {
      setValue("edad", calculated);
    }
  }, [watched.fechaNacimiento, watched.edad, setValue]);

  // Asegurar que la sede corresponda al programa elegido
  const handleProgramSwitch = (programId: ProgramId) => {
    const prog = siteConfig.programs.find((p) => p.id === programId);
    if (!prog) return;
    setValue("programa", programId, { shouldValidate: true });
    if (!prog.sedes.includes(watched.sedePreferencia)) {
      setValue("sedePreferencia", prog.sedes[0]);
    }
    if (programId === "escolar") {
      setValue("grado", siteConfig.formOptions.gradosEscolar[0]);
    } else if (
      (siteConfig.formOptions.gradosEscolar as readonly string[]).includes(
        watched.grado
      )
    ) {
      setValue("grado", "");
    }
  };

  // Cálculo de inversión en vivo
  const investment = useMemo(
    () =>
      calculateInvestment(
        watched.programa,
        watched.esExalumno === "Sí"
      ),
    [watched.programa, watched.esExalumno]
  );

  // Validación por paso antes de avanzar
  const handleNextStep = async () => {
    let fields: (keyof FormValues)[] = [];
    if (step === 1) {
      fields = [
        "programa",
        "nombresCompletos",
        "dniEstudiante",
        "fechaNacimiento",
        "telefonoEstudiante",
        "esExalumno",
      ];
    } else if (step === 2) {
      fields = ["sedePreferencia", "colegio", "grado"];
      if (watched.programa === "preuniversitario") {
        fields.push("carreraUniversidad", "areaAcademica", "rindioExamenes");
      }
      if (watched.programa === "coar") {
        fields.push("promedioRendimiento");
      }
    } else if (step === 3) {
      fields = [
        "apoderadoNombres",
        "apoderadoDni",
        "apoderadoCelular",
        "apoderadoParentesco",
      ];
    }

    const valid = await trigger(fields);
    if (valid) {
      setStep((prev) => Math.min(4, prev + 1));
    }
  };

  const clearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
    reset();
    setDraftRestored(false);
    setStep(1);
  };

  const handleCopyYape = async () => {
    try {
      await navigator.clipboard.writeText(
        siteConfig.contact.whatsappDisplayPrimary.replace(/\s+/g, "")
      );
      setCopiedYape(true);
      setTimeout(() => setCopiedYape(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const onSubmit = async (values: FormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const payload: InscripcionPayload = {
      programa: values.programa,
      programaNombre: selectedProgram.name,
      nombresCompletos: values.nombresCompletos.trim(),
      dniEstudiante: values.dniEstudiante.trim(),
      fechaNacimiento: values.fechaNacimiento,
      edad: values.edad || computeAge(values.fechaNacimiento),
      telefonoEstudiante: values.telefonoEstudiante.trim(),
      direccionActual: values.direccionActual?.trim() || "",
      distrito: values.distrito?.trim() || "",
      esExalumno: values.esExalumno,
      sedePreferencia: values.sedePreferencia,
      colegio: values.colegio.trim(),
      grado: values.grado.trim(),
      carreraUniversidad:
        values.programa === "preuniversitario"
          ? values.carreraUniversidad?.trim()
          : "",
      areaAcademica:
        values.programa === "preuniversitario" ? values.areaAcademica : "",
      rindioExamenes:
        values.programa === "preuniversitario" ? values.rindioExamenes : "",
      promedioRendimiento:
        values.programa === "coar" ? values.promedioRendimiento?.trim() : "",
      apoderadoNombres: values.apoderadoNombres.trim(),
      apoderadoDni: values.apoderadoDni.trim(),
      apoderadoCelular: values.apoderadoCelular.trim(),
      apoderadoParentesco: values.apoderadoParentesco,
      autorizaContacto: values.autorizaContacto,
      aceptaNormas: values.aceptaNormas,
      aceptaPrivacidad: values.aceptaPrivacidad,
      precioCalculado: investment.label,
      descuentoAplicado: investment.discountApplied
        ? `S/ ${investment.discount.toFixed(2)} (Exalumno)`
        : "Ninguno",
      origenLead: getStoredLeadSource(),
      website: values.website,
    };

    try {
      const result = await submitInscripcion(payload);
      setSuccessData({ result, payload });
      trackLeadConversion(selectedProgram.name, investment.finalPrice);

      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }

      // Confeti dorado y guinda (respetando prefers-reduced-motion)
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.65 },
          colors: ["#FCC803", "#612132", "#B5121B", "#FFFAF0"],
        });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "No pudimos enviar tu inscripción. Intenta nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inscripcion" className="relative overflow-hidden py-16 sm:py-24">
      {/* Adornos navideños laterales */}
      <img
        src={withBasePath("/img/navidad-corona.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-10 left-3 hidden w-24 opacity-85 drop-shadow-md 2xl:block"
      />
      <img
        src={withBasePath("/img/navidad-regalo.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-16 right-4 hidden w-24 opacity-85 drop-shadow-md 2xl:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera de sección con El Grinch interactivo */}
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 text-center md:flex-row">
          <div className="text-center md:text-left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-guinda px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-dorado">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Inscripción en línea · {siteConfig.brand.cycleName}
            </div>
            <h2
              className="font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
              style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
            >
              Formulario Inteligente de Inscripción
            </h2>
            <p className="mt-2 text-base text-tinta-secundaria dark:text-crema/80 sm:text-lg">
              Elige tu programa y completa los 4 pasos. Tu progreso se guarda
              automáticamente para que no pierdas ningún dato.
            </p>
          </div>
          <PeekingGrinch
            side="right"
            caption="¡Marca si eres exalumno y ahorra S/ 50!"
            clickCaption="¡Jo, jo! El descuento aplica en los 3 programas hasta el 27/12."
            className="shrink-0"
          />
        </div>

        {/* PASO 0: Selector visual de programa (3 tarjetas grandes tipo radio) */}
        <div className="mt-10">
          <fieldset>
            <legend className="mb-3 block text-center font-display text-lg font-bold uppercase tracking-wide text-guinda dark:text-dorado">
              Paso 0 · Selecciona tu programa
            </legend>
            <div className="grid gap-4 md:grid-cols-3">
              {siteConfig.programs.map((prog) => {
                const active = watched.programa === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleProgramSwitch(prog.id)}
                    className={`relative flex items-start justify-between gap-3 rounded-2xl border-2 p-5 text-left transition-all ${
                      active
                        ? "border-guinda bg-guinda text-crema shadow-brutal-gold -translate-y-0.5 dark:border-dorado"
                        : "border-guinda/20 bg-crema-papel text-tinta hover:border-guinda/60 dark:border-dorado/25 dark:bg-guinda-dark dark:text-crema"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                          active
                            ? "bg-dorado text-tinta"
                            : "bg-guinda/10 text-guinda dark:bg-dorado/20 dark:text-dorado"
                        }`}
                      >
                        {prog.duration}
                      </span>
                      <p className="mt-2 font-display text-xl font-bold uppercase">
                        {prog.name}
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          active
                            ? "text-crema/85"
                            : "text-tinta-secundaria dark:text-crema/75"
                        }`}
                      >
                        {prog.targetAudience}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`block font-display text-2xl font-bold ${
                          active
                            ? "text-dorado"
                            : "text-rojo-afiche dark:text-dorado"
                        }`}
                      >
                        {prog.priceLabel}
                      </span>
                      <span
                        className={`mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                          active
                            ? "border-dorado bg-dorado text-tinta"
                            : "border-guinda/30 dark:border-dorado/40"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Grid principal: Wizard (8 cols) + Panel lateral de resumen sticky (4 cols) */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Panel resumen colapsable en móvil */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setSummaryOpenMobile((p) => !p)}
              aria-expanded={summaryOpenMobile}
              className="flex w-full items-center justify-between rounded-2xl border-2 border-guinda bg-guinda px-5 py-3.5 text-left text-crema shadow-md"
            >
              <span className="flex items-center gap-2 font-display text-base font-bold uppercase">
                <Calculator className="h-5 w-5 text-dorado" />
                Resumen: {selectedProgram.shortName} ·{" "}
                <strong className="text-dorado">{investment.label}</strong>
              </span>
              <ChevronDown
                className={`h-5 w-5 text-dorado transition-transform ${
                  summaryOpenMobile ? "rotate-180" : ""
                }`}
              />
            </button>
            {summaryOpenMobile && (
              <div className="mt-2 rounded-2xl border-2 border-guinda/20 bg-crema-papel p-4 text-sm dark:border-dorado/25 dark:bg-guinda-dark">
                <p>
                  <strong>Programa:</strong> {selectedProgram.name}
                </p>
                <p className="mt-1">
                  <strong>Sede:</strong> {watched.sedePreferencia}
                </p>
                {investment.discountApplied && (
                  <p className="mt-2 rounded-lg bg-rojo-afiche px-3 py-1.5 text-xs font-extrabold text-crema">
                    Descuento exalumno aplicado: -S/{" "}
                    {investment.discount.toFixed(2)}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Formulario Wizard */}
          <div className="lg:col-span-8">
            <div className="card-poster paper-texture p-5 sm:p-8">
              {/* Cabecera con logo y barra de progreso */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-2 border-guinda/15 pb-5 dark:border-dorado/20">
                <div className="flex items-center gap-3">
                  <img
                    src={siteConfig.brand.logo}
                    alt={siteConfig.brand.name}
                    width={46}
                    height={46}
                    className="h-11 w-11 rounded-full bg-white p-0.5 ring-2 ring-dorado"
                  />
                  <div>
                    <p className="font-display text-lg font-bold uppercase text-guinda dark:text-crema">
                      Ficha · {selectedProgram.name}
                    </p>
                    <p className="text-xs font-semibold text-tinta-secundaria dark:text-crema/75">
                      {siteConfig.brand.resolution} · {siteConfig.brand.cycleName}
                    </p>
                  </div>
                </div>

                {draftRestored && (
                  <div className="flex items-center gap-2 text-xs font-bold text-guinda dark:text-dorado">
                    <Save className="h-3.5 w-3.5" />
                    <span>Borrador guardado</span>
                    <button
                      type="button"
                      onClick={clearDraft}
                      className="inline-flex items-center gap-1 rounded-full border border-guinda/30 px-2.5 py-0.5 text-[11px] hover:bg-guinda hover:text-crema dark:border-dorado/40"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Limpiar
                    </button>
                  </div>
                )}
              </div>

              {/* Barra de pasos */}
              <nav aria-label="Progreso del formulario" className="mb-8">
                <ol className="grid grid-cols-4 gap-2">
                  {STEPS.map((s) => {
                    const Icon = s.icon;
                    const done = step > s.num;
                    const active = step === s.num;
                    return (
                      <li key={s.num}>
                        <button
                          type="button"
                          onClick={() => {
                            if (s.num < step) setStep(s.num);
                          }}
                          disabled={s.num > step}
                          className={`flex w-full flex-col items-center gap-1.5 rounded-xl p-2 text-center transition ${
                            active
                              ? "bg-guinda text-dorado shadow-sm"
                              : done
                              ? "bg-dorado/25 text-guinda hover:bg-dorado/40 dark:bg-dorado/20 dark:text-dorado"
                              : "bg-guinda/5 text-tinta-secundaria opacity-70 dark:bg-guinda-deep/60 dark:text-crema/50"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold ${
                              active
                                ? "bg-dorado text-tinta"
                                : done
                                ? "bg-guinda text-dorado"
                                : "bg-guinda/15 text-guinda dark:bg-crema/10 dark:text-crema"
                            }`}
                          >
                            {done ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Icon className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wide sm:text-xs">
                            {s.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Honeypot anti-spam (oculto para humanos) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">No llenar este campo</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                <div aria-live="polite">
                  {/* PASO 1: DATOS DEL ESTUDIANTE */}
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-dorado">
                        1. Datos del Estudiante
                      </h3>

                      <div>
                        <label htmlFor="nombresCompletos" className="form-label">
                          Nombres y apellidos completos *
                        </label>
                        <input
                          id="nombresCompletos"
                          type="text"
                          autoComplete="name"
                          placeholder="Ej. María Fernanda Quispe Flores"
                          className="form-input"
                          {...register("nombresCompletos")}
                        />
                        {errors.nombresCompletos && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.nombresCompletos.message}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="dniEstudiante" className="form-label">
                            DNI o carné de extranjería *
                          </label>
                          <input
                            id="dniEstudiante"
                            type="text"
                            inputMode="numeric"
                            maxLength={12}
                            placeholder="8 dígitos"
                            className="form-input"
                            {...register("dniEstudiante")}
                          />
                          {errors.dniEstudiante && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.dniEstudiante.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="fechaNacimiento"
                            className="form-label"
                          >
                            Fecha de nacimiento *
                          </label>
                          <input
                            id="fechaNacimiento"
                            type="date"
                            autoComplete="bday"
                            className="form-input"
                            {...register("fechaNacimiento")}
                          />
                          {errors.fechaNacimiento && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.fechaNacimiento.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="edad" className="form-label">
                            Edad (automática)
                          </label>
                          <input
                            id="edad"
                            type="text"
                            readOnly
                            placeholder="Se calcula sola"
                            className="form-input bg-crema-papel/70 font-bold text-guinda dark:bg-guinda-dark dark:text-dorado"
                            {...register("edad")}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="telefonoEstudiante"
                          className="form-label"
                        >
                          Teléfono / WhatsApp del estudiante *
                        </label>
                        <input
                          id="telefonoEstudiante"
                          type="tel"
                          inputMode="numeric"
                          maxLength={9}
                          autoComplete="tel-national"
                          placeholder="Ej. 987654321"
                          className="form-input"
                          {...register("telefonoEstudiante")}
                        />
                        {errors.telefonoEstudiante && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.telefonoEstudiante.message}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="direccionActual" className="form-label">
                            Dirección actual{" "}
                            <span className="font-normal text-tinta-secundaria dark:text-crema/65">
                              (Opcional)
                            </span>
                          </label>
                          <input
                            id="direccionActual"
                            type="text"
                            autoComplete="street-address"
                            placeholder="Jr. / Av. / Urb. y número"
                            className="form-input"
                            {...register("direccionActual")}
                          />
                        </div>

                        <div>
                          <label htmlFor="distrito" className="form-label">
                            Distrito{" "}
                            <span className="font-normal text-tinta-secundaria dark:text-crema/65">
                              (Opcional)
                            </span>
                          </label>
                          <input
                            id="distrito"
                            type="text"
                            autoComplete="address-level2"
                            placeholder="Ej. San Juan Bautista, Ayacucho"
                            className="form-input"
                            {...register("distrito")}
                          />
                        </div>
                      </div>

                      {/* Condición de exalumno */}
                      <div className="rounded-xl border-2 border-dorado/60 bg-dorado/10 p-4 dark:bg-dorado/10">
                        <span className="form-label mb-2">
                          ¿Estudiaste antes en Academia Flores? *
                        </span>
                        <p className="mb-3 text-xs text-tinta-secundaria dark:text-crema/80">
                          Clave para validar el descuento de S/ 50 en todos los
                          programas hasta el{" "}
                          {siteConfig.dates.alumniDiscountDeadlineLabel}.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {(["Sí", "No"] as const).map((opt) => (
                            <label
                              key={opt}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 px-5 py-2 font-bold transition ${
                                watched.esExalumno === opt
                                  ? "border-guinda bg-guinda text-dorado"
                                  : "border-guinda/20 bg-white text-tinta dark:border-dorado/30 dark:bg-guinda-deep dark:text-crema"
                              }`}
                            >
                              <input
                                type="radio"
                                value={opt}
                                className="sr-only"
                                {...register("esExalumno")}
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* PASO 2: DATOS ACADÉMICOS (ADAPTABLES AL PROGRAMA) */}
                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-dorado">
                        2. Datos Académicos · {selectedProgram.shortName}
                      </h3>

                      {/* Sede de preferencia según programa */}
                      <div>
                        <span className="form-label">
                          Sede de preferencia *
                        </span>
                        <div className="mt-2 space-y-2.5">
                          {selectedProgram.sedes.map((sede) => (
                            <label
                              key={sede}
                              className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-sm font-bold transition ${
                                watched.sedePreferencia === sede
                                  ? "border-guinda bg-guinda/10 text-guinda dark:border-dorado dark:bg-dorado/15 dark:text-dorado"
                                  : "border-guinda/15 bg-white text-tinta hover:border-guinda/40 dark:border-dorado/20 dark:bg-guinda-deep dark:text-crema"
                              }`}
                            >
                              <input
                                type="radio"
                                value={sede}
                                className="h-4 w-4 accent-guinda"
                                {...register("sedePreferencia")}
                              />
                              <span>{sede}</span>
                            </label>
                          ))}
                        </div>
                        {errors.sedePreferencia && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.sedePreferencia.message}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="colegio" className="form-label">
                            {watched.programa === "coar"
                              ? "Colegio o institución educativa de origen *"
                              : "Colegio o institución educativa de procedencia *"}
                          </label>
                          <input
                            id="colegio"
                            type="text"
                            placeholder="Nombre de tu colegio"
                            className="form-input"
                            {...register("colegio")}
                          />
                          {errors.colegio && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.colegio.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="grado" className="form-label">
                            {watched.programa === "preuniversitario"
                              ? "Grado o año de egreso *"
                              : watched.programa === "escolar"
                              ? "Grado actual (Secundaria) *"
                              : "Grado escolar actual *"}
                          </label>

                          {watched.programa === "escolar" ? (
                            <select
                              id="grado"
                              className="form-input"
                              {...register("grado")}
                            >
                              <option value="">Selecciona tu grado</option>
                              {siteConfig.formOptions.gradosEscolar.map((g) => (
                                <option key={g} value={g}>
                                  {g}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              id="grado"
                              type="text"
                              placeholder={
                                watched.programa === "preuniversitario"
                                  ? "Ej. 5.° de secundaria o Egresado 2025"
                                  : "Ej. 2.° de secundaria"
                              }
                              className="form-input"
                              {...register("grado")}
                            />
                          )}

                          {errors.grado && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.grado.message}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Campos exclusivos de PREUNIVERSITARIO */}
                      {watched.programa === "preuniversitario" && (
                        <>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="carreraUniversidad"
                                className="form-label"
                              >
                                Carrera / Facultad y Universidad objetivo *
                              </label>
                              <input
                                id="carreraUniversidad"
                                type="text"
                                placeholder="Ej. Ingeniería Civil – UNSCH"
                                className="form-input"
                                {...register("carreraUniversidad")}
                              />
                              {errors.carreraUniversidad && (
                                <p className="form-error">
                                  <AlertCircle className="h-4 w-4 shrink-0" />
                                  {errors.carreraUniversidad.message}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="areaAcademica"
                                className="form-label"
                              >
                                Área académica *
                              </label>
                              <select
                                id="areaAcademica"
                                className="form-input"
                                {...register("areaAcademica")}
                              >
                                <option value="">Selecciona un área</option>
                                {siteConfig.formOptions.areasAcademicas.map(
                                  (area) => (
                                    <option key={area} value={area}>
                                      {area}
                                    </option>
                                  )
                                )}
                              </select>
                              {errors.areaAcademica && (
                                <p className="form-error">
                                  <AlertCircle className="h-4 w-4 shrink-0" />
                                  {errors.areaAcademica.message}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <span className="form-label">
                              ¿Rindió exámenes anteriores o simulacros? *
                            </span>
                            <div className="mt-2 flex gap-3">
                              {(["Sí", "No"] as const).map((opt) => (
                                <label
                                  key={opt}
                                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 px-5 py-2 font-bold transition ${
                                    watched.rindioExamenes === opt
                                      ? "border-guinda bg-guinda text-dorado"
                                      : "border-guinda/20 bg-white text-tinta dark:border-dorado/30 dark:bg-guinda-deep dark:text-crema"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    value={opt}
                                    className="sr-only"
                                    {...register("rindioExamenes")}
                                  />
                                  <span>{opt}</span>
                                </label>
                              ))}
                            </div>
                            {errors.rindioExamenes && (
                              <p className="form-error">
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                {errors.rindioExamenes.message}
                              </p>
                            )}
                          </div>
                        </>
                      )}

                      {/* Campo exclusivo de COAR */}
                      {watched.programa === "coar" && (
                        <div>
                          <label
                            htmlFor="promedioRendimiento"
                            className="form-label"
                          >
                            Promedio / rendimiento académico actual *
                          </label>
                          <input
                            id="promedioRendimiento"
                            type="text"
                            placeholder="Ej. AD / 18.5 / Primeros puestos"
                            className="form-input"
                            {...register("promedioRendimiento")}
                          />
                          {errors.promedioRendimiento && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.promedioRendimiento.message}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Nota informativa oficial del programa */}
                      <div className="flex items-start gap-3 rounded-xl border-l-4 border-dorado-dark bg-dorado/15 p-4 text-sm text-tinta dark:bg-dorado/10 dark:text-crema">
                        <Info
                          className="mt-0.5 h-5 w-5 shrink-0 text-guinda dark:text-dorado"
                          aria-hidden="true"
                        />
                        <p>{selectedProgram.formNote}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* PASO 3: DATOS DEL APODERADO */}
                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-dorado">
                        3. Datos del Padre, Madre o Apoderado
                      </h3>
                      <p className="text-sm text-tinta-secundaria dark:text-crema/80">
                        Estos datos permiten registrar al apoderado para
                        coordinaciones y consultar notas, asistencia y avance
                        directamente en nuestro Sistema Académico.
                      </p>

                      <div>
                        <label
                          htmlFor="apoderadoNombres"
                          className="form-label"
                        >
                          Nombres y apellidos del apoderado *
                        </label>
                        <input
                          id="apoderadoNombres"
                          type="text"
                          placeholder="Ej. Carlos Alberto Quispe Ramos"
                          className="form-input"
                          {...register("apoderadoNombres")}
                        />
                        {errors.apoderadoNombres && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.apoderadoNombres.message}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="apoderadoDni" className="form-label">
                            N.° de DNI del apoderado *
                          </label>
                          <input
                            id="apoderadoDni"
                            type="text"
                            inputMode="numeric"
                            maxLength={12}
                            placeholder="8 dígitos"
                            className="form-input"
                            {...register("apoderadoDni")}
                          />
                          {errors.apoderadoDni && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.apoderadoDni.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="apoderadoCelular"
                            className="form-label"
                          >
                            Celular / WhatsApp del apoderado *
                          </label>
                          <input
                            id="apoderadoCelular"
                            type="tel"
                            inputMode="numeric"
                            maxLength={9}
                            placeholder="Ej. 966123456"
                            className="form-input"
                            {...register("apoderadoCelular")}
                          />
                          {errors.apoderadoCelular && (
                            <p className="form-error">
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              {errors.apoderadoCelular.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="form-label">Parentesco *</span>
                        <div className="mt-2 flex flex-wrap gap-3">
                          {siteConfig.formOptions.parentescos.map((rel) => (
                            <label
                              key={rel}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-2 px-5 py-2 font-bold transition ${
                                watched.apoderadoParentesco === rel
                                  ? "border-guinda bg-guinda text-dorado"
                                  : "border-guinda/20 bg-white text-tinta dark:border-dorado/30 dark:bg-guinda-deep dark:text-crema"
                              }`}
                            >
                              <input
                                type="radio"
                                value={rel}
                                className="sr-only"
                                {...register("apoderadoParentesco")}
                              />
                              <span>{rel}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* PASO 4: CONFIRMACIÓN Y CONSENTIMIENTO */}
                  {step === 4 && (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-dorado">
                        4. Confirmación y Consentimiento
                      </h3>

                      {/* Resumen rápido antes de enviar */}
                      <div className="rounded-xl border border-guinda/20 bg-white p-4 text-sm dark:border-dorado/20 dark:bg-guinda-deep/80">
                        <p className="mb-2 font-display text-sm font-bold uppercase text-guinda dark:text-dorado">
                          Verifica tus datos antes de enviar
                        </p>
                        <dl className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              Estudiante
                            </dt>
                            <dd className="font-bold">
                              {watched.nombresCompletos}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              DNI / Celular
                            </dt>
                            <dd className="font-bold">
                              {watched.dniEstudiante} ·{" "}
                              {watched.telefonoEstudiante}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              Programa
                            </dt>
                            <dd className="font-bold">{selectedProgram.name}</dd>
                          </div>
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              Sede
                            </dt>
                            <dd className="font-bold">
                              {watched.sedePreferencia}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              Apoderado ({watched.apoderadoParentesco})
                            </dt>
                            <dd className="font-bold">
                              {watched.apoderadoNombres} ·{" "}
                              {watched.apoderadoCelular}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs text-tinta-secundaria dark:text-crema/65">
                              Inversión estimada
                            </dt>
                            <dd className="font-bold text-rojo-afiche dark:text-dorado">
                              {investment.label}
                              {investment.discountApplied &&
                                " (con descuento exalumno)"}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Bloque estético y sutil de pago por Yape */}
                      <div className="overflow-hidden rounded-2xl border border-[#742284]/25 bg-gradient-to-br from-[#742284]/[0.06] via-white to-dorado/[0.08] p-4 shadow-sm dark:border-[#a855f7]/30 dark:from-[#742284]/25 dark:via-guinda-deep/90 dark:to-guinda-dark">
                        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
                          {/* QR Yape enmarcado, escaneable y expandible al hacer clic */}
                          <button
                            type="button"
                            onClick={() => setQrZoom(true)}
                            aria-label="Ampliar código QR de Yape a tamaño completo"
                            className="group relative shrink-0 overflow-hidden rounded-2xl bg-[#742284] p-2 shadow-md ring-2 ring-[#742284]/25 transition hover:scale-105 hover:ring-dorado"
                          >
                            <img
                              src={siteConfig.contact.yapeQr}
                              alt={`QR oficial de Yape a nombre de ${siteConfig.contact.yapeHolder}`}
                              loading="lazy"
                              className="h-44 w-36 rounded-xl object-cover sm:h-48 sm:w-40"
                            />
                            <span className="absolute inset-x-2 bottom-2 inline-flex items-center justify-center gap-1 rounded-full bg-guinda-deep/90 px-2.5 py-1 text-[11px] font-extrabold text-dorado backdrop-blur-sm transition group-hover:bg-dorado group-hover:text-tinta">
                              <Maximize2 className="h-3 w-3" aria-hidden="true" />
                              Toca para ampliar
                            </span>
                          </button>

                          {/* Detalles sutiles e instrucción de comprobante */}
                          <div className="flex-1 text-center sm:text-left">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#742284]/12 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#742284] dark:bg-[#a855f7]/25 dark:text-[#e9d5ff]">
                              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                              Pago rápido con Yape (opcional ahora)
                            </span>

                            <h4 className="mt-2 font-display text-lg font-bold uppercase text-guinda dark:text-crema">
                              Inversión estimada:{" "}
                              <span className="text-[#742284] dark:text-dorado">
                                {investment.label}
                              </span>
                            </h4>

                            <p className="mt-1 text-xs leading-relaxed text-tinta-secundaria dark:text-crema/80">
                              Titular:{" "}
                              <strong className="text-tinta dark:text-crema">
                                {siteConfig.contact.yapeHolder}
                              </strong>
                            </p>

                            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                              <span className="inline-flex items-center rounded-lg border border-[#742284]/25 bg-white px-3 py-1.5 font-mono text-sm font-extrabold tracking-wide text-[#742284] dark:border-[#a855f7]/35 dark:bg-guinda-deep dark:text-dorado">
                                {siteConfig.contact.whatsappDisplayPrimary}
                              </span>
                              <button
                                type="button"
                                onClick={handleCopyYape}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#742284] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#5f1a6d]"
                              >
                                {copiedYape ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    ¡Copiado!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    Copiar número
                                  </>
                                )}
                              </button>
                            </div>

                            <p className="mt-3 flex items-start justify-center gap-2 rounded-xl bg-guinda/5 p-2.5 text-xs leading-snug text-tinta/90 dark:bg-guinda-deep/70 dark:text-crema/85 sm:justify-start">
                              <MessageCircle
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                                aria-hidden="true"
                              />
                              <span>
                                Una vez realizado el yapeo,{" "}
                                <strong>
                                  envía la captura del comprobante al WhatsApp{" "}
                                  {siteConfig.contact.whatsappDisplayPrimary}
                                </strong>{" "}
                                junto con tu código de inscripción para validar
                                tu matrícula.
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* 3 Checkboxes obligatorios */}
                      <div className="space-y-3.5">
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-guinda/15 bg-white p-3.5 dark:border-dorado/20 dark:bg-guinda-deep/70">
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-guinda"
                            {...register("autorizaContacto")}
                          />
                          <span className="text-sm leading-snug">
                            Autorizo el contacto por WhatsApp o llamada
                            telefónica para el envío de información académica y
                            acceso al Sistema Académico. *
                          </span>
                        </label>
                        {errors.autorizaContacto && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.autorizaContacto.message}
                          </p>
                        )}

                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-guinda/15 bg-white p-3.5 dark:border-dorado/20 dark:bg-guinda-deep/70">
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-guinda"
                            {...register("aceptaNormas")}
                          />
                          <span className="text-sm leading-snug">
                            Acepto las normas internas y políticas de
                            inscripción de {siteConfig.brand.name}. *
                          </span>
                        </label>
                        {errors.aceptaNormas && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.aceptaNormas.message}
                          </p>
                        )}

                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-guinda/15 bg-white p-3.5 dark:border-dorado/20 dark:bg-guinda-deep/70">
                          <input
                            type="checkbox"
                            className="mt-1 h-5 w-5 shrink-0 accent-guinda"
                            {...register("aceptaPrivacidad")}
                          />
                          <span className="text-sm leading-snug">
                            He leído la{" "}
                            <Link
                              href="/privacidad"
                              target="_blank"
                              className="font-extrabold text-guinda underline dark:text-dorado"
                            >
                              Política de Privacidad
                            </Link>{" "}
                            (Ley N.° 29733 de Protección de Datos Personales). *
                          </span>
                        </label>
                        {errors.aceptaPrivacidad && (
                          <p className="form-error">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {errors.aceptaPrivacidad.message}
                          </p>
                        )}
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-rojo-afiche bg-rojo-afiche/10 p-4 text-sm font-bold text-rojo-afiche dark:text-dorado-soft"
                        >
                          <span className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 shrink-0" />
                            {submitError}
                          </span>
                          <button
                            type="submit"
                            className="rounded-full bg-rojo-afiche px-4 py-1.5 text-xs font-extrabold text-crema"
                          >
                            Reintentar
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Controles Atrás / Siguiente / Enviar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-guinda/15 pt-6 dark:border-dorado/20">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((p) => p - 1)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-guinda/30 px-5 py-2.5 text-sm font-extrabold text-guinda transition hover:bg-guinda/5 dark:border-dorado/30 dark:text-dorado"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Atrás
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-tinta-secundaria dark:text-crema/70">
                      * Campos obligatorios
                    </span>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="btn-gold relative ml-auto"
                    >
                      <SantaHat className="absolute -top-3.5 -right-2 h-7 w-7 rotate-12" />
                      Siguiente paso
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gold relative ml-auto disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <SantaHat className="absolute -top-3.5 -right-2 h-7 w-7 rotate-12" />
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Enviando…
                        </>
                      ) : (
                        <>
                          Enviar inscripción
                          <CheckCircle2 className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* PANEL LATERAL DE RESUMEN Y CALCULADORA (STICKY EN ESCRITORIO) */}
          <aside className="hidden lg:col-span-4 lg:block lg:sticky lg:top-24">
            <div className="card-poster overflow-hidden">
              <div className="relative bg-guinda p-5 pt-7 text-crema">
                <SnowCapEdge className="absolute left-0 top-0" />
                <div className="flex items-center gap-2 text-dorado">
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                  <span className="font-display text-sm font-bold uppercase tracking-wider">
                    Resumen en vivo
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase">
                  {selectedProgram.name}
                </h3>
                <p className="text-xs text-crema/85">
                  {selectedProgram.duration} · {siteConfig.brand.cycleName}
                </p>
              </div>

              <div className="space-y-4 bg-crema-papel p-5 text-sm dark:bg-guinda-dark">
                <div>
                  <span className="text-xs font-bold uppercase text-tinta-secundaria dark:text-crema/65">
                    Sede elegida
                  </span>
                  <p className="mt-0.5 font-bold text-tinta dark:text-crema">
                    {watched.sedePreferencia || "Por seleccionar"}
                  </p>
                </div>

                <div className="border-t-2 border-dashed border-guinda/20 pt-4 dark:border-dorado/25">
                  <div className="flex items-center justify-between">
                    <span className="text-tinta-secundaria dark:text-crema/75">
                      Inversión regular
                    </span>
                    <span className="font-bold">
                      {investment.basePrice !== null
                        ? `S/ ${investment.basePrice.toFixed(2)}`
                        : "Consultar"}
                    </span>
                  </div>

                  {investment.discountApplied && (
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-rojo-afiche px-3 py-1.5 text-xs font-extrabold text-crema">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5 text-dorado" />
                        Descuento exalumno
                      </span>
                      <span>- S/ {investment.discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="font-display text-base font-bold uppercase text-guinda dark:text-crema">
                      Total a invertir
                    </span>
                    <span className="font-display text-3xl font-bold text-rojo-afiche dark:text-dorado">
                      {investment.label}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-guinda/5 p-3.5 text-xs text-tinta-secundaria dark:bg-guinda-deep/70 dark:text-crema/80">
                  <p className="flex items-center gap-1.5 font-extrabold text-guinda dark:text-dorado">
                    <Award className="h-4 w-4" />
                    Pagos también por Yape
                  </p>
                  <p className="mt-1">
                    Yape oficial: <strong>{siteConfig.contact.whatsappDisplayPrimary}</strong>{" "}
                    ({siteConfig.contact.yapeHolder}). Recibirás tu código al
                    completar la ficha.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Lightbox para ampliar el QR de Yape */}
      <AnimatePresence>
        {qrZoom && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Código QR de Yape en tamaño completo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQrZoom(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-dorado bg-[#742284] p-4 text-center text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setQrZoom(false)}
                aria-label="Cerrar código QR"
                className="absolute right-3 top-3 rounded-full bg-black/35 p-2 text-white hover:bg-black/55"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="font-display text-xl font-bold uppercase text-dorado">
                Yape · {selectedProgram.shortName} ({investment.label})
              </p>
              <p className="mb-3 text-xs text-white/90">
                Envía tu comprobante al WhatsApp{" "}
                <strong>{siteConfig.contact.whatsappDisplayPrimary}</strong>
              </p>
              <img
                src={siteConfig.contact.yapeQr}
                alt={`QR Yape tamaño completo - ${siteConfig.contact.yapeHolder}`}
                className="mx-auto max-h-[68vh] w-auto rounded-2xl shadow-xl"
              />
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyYape}
                  className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-5 py-2 text-xs font-extrabold uppercase text-tinta shadow hover:bg-dorado-soft"
                >
                  {copiedYape ? (
                    <>
                      <Check className="h-4 w-4" />
                      ¡Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar {siteConfig.contact.whatsappDisplayPrimary}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setQrZoom(false)}
                  className="rounded-full border border-white/40 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL DE ÉXITO CON CÓDIGO ÚNICO Y CONFIRMACIÓN POR WHATSAPP */}
      <AnimatePresence>
        {successData && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-exito-titulo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border-4 border-dorado bg-crema text-tinta shadow-2xl dark:bg-guinda-dark dark:text-crema"
            >
              <button
                type="button"
                onClick={() => {
                  setSuccessData(null);
                  reset();
                  setStep(1);
                }}
                aria-label="Cerrar ventana"
                className="absolute right-4 top-4 rounded-full bg-guinda/10 p-2 text-guinda hover:bg-guinda/20 dark:bg-crema/10 dark:text-dorado"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-guinda px-6 py-7 text-center text-crema">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-dorado text-tinta shadow-lg">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="modal-exito-titulo"
                  className="mt-3 font-display text-3xl font-bold uppercase text-dorado"
                >
                  ¡Inscripción registrada!
                </h3>
                <p className="mt-1 text-sm text-crema/90">
                  Bienvenido(a) a {siteConfig.brand.name}
                </p>

                <div className="mt-4 inline-block rounded-xl border-2 border-dorado bg-guinda-deep px-5 py-2">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-dorado-soft">
                    Código de inscripción
                  </span>
                  <span className="font-mono text-2xl font-extrabold tracking-wider text-dorado">
                    {successData.result.codigoInscripcion}
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-6 text-sm">
                {successData.result.mode === "demo" && (
                  <p className="rounded-xl border border-dorado-dark bg-dorado/15 p-3 text-xs font-bold text-tinta dark:text-dorado-soft">
                    {successData.result.message}
                  </p>
                )}

                <div className="rounded-xl bg-crema-papel p-4 dark:bg-guinda-deep/70">
                  <p>
                    <strong>Estudiante:</strong>{" "}
                    {successData.payload.nombresCompletos}
                  </p>
                  <p className="mt-1">
                    <strong>Programa:</strong>{" "}
                    {successData.payload.programaNombre}
                  </p>
                  <p className="mt-1">
                    <strong>Sede:</strong> {successData.payload.sedePreferencia}
                  </p>
                  <p className="mt-1">
                    <strong>Inversión:</strong>{" "}
                    {successData.payload.precioCalculado}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hola Academia Flores, acabo de inscribirme al ${siteConfig.brand.cycleName}.\n• Código: ${successData.result.codigoInscripcion}\n• Estudiante: ${successData.payload.nombresCompletos}\n• Programa: ${successData.payload.programaNombre}\n• Sede: ${successData.payload.sedePreferencia}\n• Inversión: ${successData.payload.precioCalculado}\nAdjunto mi comprobante de pago por Yape para confirmar mi matrícula.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <MessageCircle className="h-5 w-5" />
                  Enviar comprobante por WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    reset();
                    setStep(1);
                  }}
                  className="w-full rounded-full py-2.5 text-xs font-extrabold uppercase tracking-wider text-tinta-secundaria hover:text-guinda dark:text-crema/70 dark:hover:text-dorado"
                >
                  Registrar otro estudiante
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
