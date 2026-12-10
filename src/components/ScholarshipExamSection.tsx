"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  AlertCircle,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  GraduationCap,
  Loader2,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  QrCode,
  Snowflake,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig, withBasePath } from "@/config/siteConfig";
import { BecaPayload, submitBeca, SubmitResult } from "@/lib/submitInscripcion";
import { getStoredLeadSource, trackLeadConversion } from "@/lib/analytics";
import {
  ChristmasLightsGarland,
  ReindeerAccent,
  SantaHat,
  SnowCapEdge,
} from "./ChristmasDecor";
import { TornPaperEdge } from "./TornPaperEdge";

const BECAS_SEDES = [
  "Sede 1: Av. Cusco (Ref.: Frente al Parque Ecológico)",
  "Sede 2: Jr. Mariano Bellido N.° 119",
  "Sede 3: Jr. Sol N.° 461",
  "Sede 4: Enace, Parque del Avión",
] as const;

const BECAS_GRADOS = [
  "3.° de secundaria",
  "4.° de secundaria",
  "5.° de secundaria",
  "Egresado(a)",
] as const;

const becaSchema = z.object({
  nombresCompletos: z
    .string()
    .trim()
    .min(5, "Ingresa tus nombres y apellidos completos."),
  dniEstudiante: z
    .string()
    .trim()
    .regex(/^\d{8,12}$/, "Ingresa 8 dígitos (DNI) o hasta 12 (CE)."),
  telefonoEstudiante: z
    .string()
    .trim()
    .regex(/^9\d{8}$/, "El celular debe tener 9 dígitos y empezar con 9."),
  gradoCondicion: z.string().min(1, "Selecciona tu grado o condición."),
  colegio: z.string().trim().min(3, "Ingresa el nombre de tu colegio."),
  sedeExamen: z.string().min(1, "Elige la sede donde rendirás el examen."),
  apoderadoCelular: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^9\d{8}$/.test(v), {
      message: "Si ingresas celular del apoderado, debe tener 9 dígitos y empezar con 9.",
    }),
  website: z.string().optional(),
});

type BecaFormValues = z.infer<typeof becaSchema>;

export function ScholarshipExamSection() {
  const [flyerZoom, setFlyerZoom] = useState(false);
  const [qrZoom, setQrZoom] = useState(false);
  const [copiedYape, setCopiedYape] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    result: SubmitResult;
    payload: BecaPayload;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BecaFormValues>({
    resolver: zodResolver(becaSchema),
    defaultValues: {
      nombresCompletos: "",
      dniEstudiante: "",
      telefonoEstudiante: "",
      gradoCondicion: "5.° de secundaria",
      colegio: "",
      sedeExamen: BECAS_SEDES[0],
      apoderadoCelular: "",
      website: "",
    },
  });

  const handleCopyYape = async () => {
    try {
      await navigator.clipboard.writeText(
        siteConfig.contact.whatsappDisplayPrimary.replace(/\s+/g, "")
      );
      setCopiedYape(true);
      setTimeout(() => setCopiedYape(false), 2200);
    } catch {
      // ignore
    }
  };

  const onSubmit = async (values: BecaFormValues) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const payload: BecaPayload = {
      nombresCompletos: values.nombresCompletos.trim(),
      dniEstudiante: values.dniEstudiante.trim(),
      telefonoEstudiante: values.telefonoEstudiante.trim(),
      gradoCondicion: values.gradoCondicion,
      colegio: values.colegio.trim(),
      sedeExamen: values.sedeExamen,
      apoderadoCelular: values.apoderadoCelular?.trim() || "",
      origenLead: getStoredLeadSource(),
      website: values.website,
    };

    try {
      const result = await submitBeca(payload);
      setSuccessData({ result, payload });
      trackLeadConversion("Examen de Becas por Navidad", 1);

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced) {
        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#FCC803", "#B5121B", "#22C55E", "#612132", "#FFFFFF"],
        });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "No pudimos registrar tu inscripción. Intenta nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="examen-becas"
      className="relative overflow-hidden bg-gradient-to-b from-guinda-deep via-guinda to-guinda-dark text-crema"
    >
      {/* Fondo sutil de árboles de Navidad */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-cover bg-bottom opacity-20 mix-blend-luminosity"
        style={{
          backgroundImage: `url('${withBasePath("/img/navidad-fondo-arboles.webp")}')`,
        }}
      />

      {/* Adornos navideños colgantes a los costados */}
      <img
        src={withBasePath("/img/navidad-esferas.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="ornament-sway pointer-events-none absolute -top-2 left-2 z-10 hidden w-28 opacity-90 drop-shadow-lg xl:block"
      />
      <img
        src={withBasePath("/img/navidad-esferas.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="ornament-sway pointer-events-none absolute -top-2 right-2 z-10 hidden w-28 -scale-x-100 opacity-90 drop-shadow-lg xl:block"
      />
      <img
        src={withBasePath("/img/navidad-arbol.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-12 left-3 z-10 hidden w-24 opacity-85 drop-shadow-xl 2xl:block"
      />
      <img
        src={withBasePath("/img/navidad-regalos2.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-12 right-3 z-10 hidden w-24 opacity-85 drop-shadow-xl 2xl:block"
      />

      {/* Guirnalda navideña superior con parpadeo constante */}
      <ChristmasLightsGarland className="relative z-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        {/* Encabezado festivo navideño con Papá Noel (sin mención textual a Pluz) */}
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-3 inline-flex flex-wrap items-center justify-center gap-2">
            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-rojo-afiche px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-crema ring-2 ring-dorado/80 shadow-md">
              <SantaHat className="absolute -top-4 -left-3 h-7 w-7 -rotate-12" />
              <Gift className="h-4 w-4 text-dorado" aria-hidden="true" />
              Especial de Navidad · Sábado 19 de Diciembre
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-tinta">
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              Inscripción: S/ 1.00
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <motion.img
              src={withBasePath("/img/navidad-papanoel.webp")}
              alt="Papá Noel celebrando el Examen de Becas por Navidad"
              loading="lazy"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-28 w-auto drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] sm:h-32"
            />
            <div className="text-center md:text-left">
              <h2
                className="font-display font-bold uppercase leading-[1.06] tracking-tight text-crema"
                style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
              >
                Examen de Becas por{" "}
                <span className="text-dorado">Navidad</span>
              </h2>
              <div className="mt-1.5 flex items-center justify-center gap-2 text-dorado/90 md:justify-start">
                <ReindeerAccent className="h-8 w-16" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-dorado-soft">
                  36 becas en 4 sedes de Ayacucho
                </span>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-crema/90 sm:text-lg">
            <strong className="text-dorado">
              ¡El mejor regalo de esta Navidad es tu ingreso a la universidad!
            </strong>{" "}
            En Academia Preuniversitaria Flores celebramos estas fiestas
            navideñas impulsando tus sueños. Este{" "}
            <strong>sábado 19 de diciembre</strong>, ven y demuestra todo tu
            potencial en nuestro{" "}
            <strong>Examen de Becas – Nivel Preuniversitario</strong> (para
            estudiantes de 3.°, 4.°, 5.° de secundaria y egresados).{" "}
            <em>¡Donde tu talento florece!</em>
          </p>
        </div>

        {/* Grid principal: Flyer grande + detalles (6 cols) | Formulario EXCLUSIVO de Becas (6 cols) */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Columna izquierda: Flyer oficial grande + beneficios + 4 sedes */}
          <div className="space-y-6 lg:col-span-6">
            {/* Flyer grande destacado */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="relative overflow-hidden rounded-3xl border-4 border-dorado bg-guinda-deep p-2.5 shadow-brutal-gold"
            >
              <button
                type="button"
                onClick={() => setFlyerZoom(true)}
                aria-label="Ampliar flyer oficial del Examen de Becas por Navidad"
                className="group relative block w-full overflow-hidden rounded-2xl text-left"
              >
                <img
                  src={withBasePath("/img/examen-becas-navidad.webp")}
                  alt="Flyer oficial Examen de Becas por Navidad - Sábado 19 de diciembre - 36 beneficiarios"
                  className="w-full rounded-2xl object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-guinda-deep/90 px-3.5 py-1.5 text-xs font-extrabold text-dorado ring-1 ring-dorado/60 backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ampliar flyer
                </span>
              </button>
            </motion.div>

            {/* Tarjeta de 36 Beneficiarios + Regalos por sede */}
            <div className="rounded-2xl border-2 border-dorado/40 bg-guinda-deep/85 p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dorado/20 pb-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold uppercase text-dorado">
                  <Trophy className="h-5 w-5" aria-hidden="true" />
                  Regalos académicos por cada sede
                </h3>
                <span className="rounded-full bg-rojo-afiche px-3 py-1 text-xs font-extrabold uppercase text-crema">
                  Total: 36 Beneficiarios
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-dorado/30 bg-guinda/70 p-3">
                  <span className="block font-display text-2xl font-bold text-dorado">
                    1
                  </span>
                  <span className="text-xs font-bold text-crema">
                    Beca completa
                  </span>
                </div>
                <div className="rounded-xl border border-dorado/30 bg-guinda/70 p-3">
                  <span className="block font-display text-2xl font-bold text-dorado">
                    3
                  </span>
                  <span className="text-xs font-bold text-crema">
                    Medias becas
                  </span>
                </div>
                <div className="rounded-xl border border-dorado/30 bg-guinda/70 p-3">
                  <span className="block font-display text-2xl font-bold text-dorado">
                    5
                  </span>
                  <span className="text-xs font-bold text-crema">
                    Cuartos de beca
                  </span>
                </div>
              </div>

              {/* 4 Sedes del Examen */}
              <div className="mt-5">
                <h4 className="mb-2.5 flex items-center gap-1.5 font-display text-base font-bold uppercase text-dorado-soft">
                  <MapPin className="h-4 w-4 text-dorado" aria-hidden="true" />
                  Te esperamos en nuestras 4 sedes:
                </h4>
                <ul className="grid gap-2 text-sm text-crema/90 sm:grid-cols-2">
                  {BECAS_SEDES.map((sede) => (
                    <li
                      key={sede}
                      className="flex items-start gap-2 rounded-xl bg-guinda/55 px-3 py-2 text-xs font-semibold"
                    >
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-dorado"
                        aria-hidden="true"
                      />
                      <span>{sede}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dorado/20 pt-3 text-xs font-bold text-crema/90">
                <span className="inline-flex items-center gap-1.5 text-dorado">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Informes: 999 180 119 / 926 030 085
                </span>
                <span className="text-crema/80">
                  ¡Inscripciones abiertas hasta agotar vacantes!
                </span>
              </div>
            </div>
          </div>

          {/* Columna derecha: FORMULARIO EXCLUSIVO PARA EL EXAMEN DE BECAS */}
          <div id="form-becas" className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="card-poster paper-texture overflow-hidden text-tinta dark:text-crema">
              {/* Cabecera roja/guinda navideña diferenciadora con borde de nieve */}
              <div className="relative bg-gradient-to-r from-rojo-afiche via-guinda to-rojo-afiche p-6 pt-7 text-crema">
                <SnowCapEdge className="absolute left-0 top-0" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-tinta">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Formulario Exclusivo · Examen de Becas
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-3 py-1 text-xs font-extrabold text-dorado">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Sábado 19 Dic
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
                  Inscríbete al Examen de Becas
                </h3>
                <p className="mt-1 text-xs text-crema/90 sm:text-sm">
                  Este formulario es <strong>únicamente para el Examen de Becas por Navidad</strong>{" "}
                  (Nivel Preuniversitario · Inversión simbólica:{" "}
                  <strong className="text-dorado">S/ 1.00</strong>).
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 p-5 sm:p-7"
              >
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                </div>

                <div>
                  <label htmlFor="beca-nombres" className="form-label">
                    Nombres y apellidos completos *
                  </label>
                  <input
                    id="beca-nombres"
                    type="text"
                    placeholder="Ej. Luis Fernando Quispe Huamán"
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

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="beca-dni" className="form-label">
                      DNI o carné de extranjería *
                    </label>
                    <input
                      id="beca-dni"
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
                    <label htmlFor="beca-celular" className="form-label">
                      Celular / WhatsApp del postulante *
                    </label>
                    <input
                      id="beca-celular"
                      type="tel"
                      inputMode="numeric"
                      maxLength={9}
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
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="beca-grado" className="form-label">
                      Grado o condición *
                    </label>
                    <select
                      id="beca-grado"
                      className="form-input"
                      {...register("gradoCondicion")}
                    >
                      {BECAS_GRADOS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    {errors.gradoCondicion && (
                      <p className="form-error">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        {errors.gradoCondicion.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="beca-colegio" className="form-label">
                      Colegio de procedencia *
                    </label>
                    <input
                      id="beca-colegio"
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
                </div>

                {/* Sede del Examen (4 sedes exactas del flyer) */}
                <div>
                  <label htmlFor="beca-sede" className="form-label">
                    Sede donde rendirás el Examen de Becas *
                  </label>
                  <select
                    id="beca-sede"
                    className="form-input"
                    {...register("sedeExamen")}
                  >
                    {BECAS_SEDES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.sedeExamen && (
                    <p className="form-error">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {errors.sedeExamen.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="beca-apoderado" className="form-label">
                    Celular del padre o apoderado{" "}
                    <span className="font-normal text-tinta-secundaria dark:text-crema/65">
                      (Opcional)
                    </span>
                  </label>
                  <input
                    id="beca-apoderado"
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

                {/* Bloque Yape S/ 1.00 más grande e interactivo (clic para expandir) */}
                <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-[#742284]/35 bg-gradient-to-br from-[#742284]/10 via-white to-dorado/10 p-4 shadow-sm sm:flex-row dark:border-[#a855f7]/40 dark:from-[#742284]/25 dark:via-guinda-deep dark:to-guinda-dark">
                  <button
                    type="button"
                    onClick={() => setQrZoom(true)}
                    aria-label="Ampliar código QR de Yape a tamaño completo"
                    className="group relative shrink-0 overflow-hidden rounded-2xl bg-[#742284] p-2 shadow-lg ring-2 ring-[#742284]/30 transition hover:scale-105 hover:ring-dorado focus-visible:outline-dorado"
                  >
                    <img
                      src={siteConfig.contact.yapeQr}
                      alt="QR Yape inscripción Examen de Becas S/ 1.00 - clic para ampliar"
                      loading="lazy"
                      className="h-44 w-36 rounded-xl object-cover sm:h-48 sm:w-40"
                    />
                    <span className="absolute inset-x-2 bottom-2 inline-flex items-center justify-center gap-1 rounded-full bg-guinda-deep/90 px-2.5 py-1 text-[11px] font-extrabold text-dorado shadow backdrop-blur-sm transition group-hover:bg-dorado group-hover:text-tinta">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Toca para ampliar
                    </span>
                  </button>
                  <div className="flex-1 text-center text-xs sm:text-left">
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-[#742284]/15 px-3 py-1 text-[11px] font-extrabold uppercase text-[#742284] dark:bg-[#a855f7]/25 dark:text-[#e9d5ff]">
                      <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                      Derecho de examen: S/ 1.00 por Yape
                    </p>
                    <p className="mt-2 text-sm font-bold text-tinta dark:text-crema">
                      Titular: {siteConfig.contact.yapeHolder}
                    </p>
                    <p className="mt-1 leading-relaxed text-tinta-secundaria dark:text-crema/85">
                      Haz clic en el QR para verlo en <strong>tamaño completo</strong>,
                      yapea <strong>S/ 1.00</strong> al{" "}
                      <strong>{siteConfig.contact.whatsappDisplayPrimary}</strong> y
                      envía tu comprobante por WhatsApp al finalizar.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                      <button
                        type="button"
                        onClick={handleCopyYape}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#742284] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#5f1a6d]"
                      >
                        {copiedYape ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            ¡Número copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copiar 926 030 085
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setQrZoom(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#742284]/40 bg-white px-3 py-1.5 text-xs font-bold text-[#742284] transition hover:bg-[#742284]/10 dark:border-[#a855f7]/40 dark:bg-guinda-deep dark:text-dorado"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Ver QR grande
                      </button>
                    </div>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border-2 border-rojo-afiche bg-rojo-afiche/10 p-3 text-xs font-bold text-rojo-afiche dark:text-dorado-soft"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gold relative w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <SantaHat className="absolute -top-4 -right-1 h-8 w-8 rotate-12" />
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Registrando en el Examen de Becas…
                    </>
                  ) : (
                    <>
                      <GraduationCap className="h-5 w-5" />
                      Reservar mi cupo al Examen de Becas
                    </>
                  )}
                </button>

                <p className="text-center text-xs font-semibold text-tinta-secundaria dark:text-crema/75">
                  ¡Que esta Navidad sea el inicio de tu gran meta universitaria!
                  ¡Felices Fiestas!
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Borde inferior de papel rasgado */}
      <TornPaperEdge
        fillClass="fill-crema dark:fill-guinda-deep"
        className="relative z-10 -mb-px"
      />

      {/* Lightbox para ampliar el código QR de Yape a tamaño completo */}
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
                Yape · Examen de Becas (S/ 1.00)
              </p>
              <p className="mb-3 text-xs text-white/90">
                Escanea el código y envía tu comprobante al WhatsApp{" "}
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

      {/* Lightbox para ampliar el flyer */}
      <AnimatePresence>
        {flyerZoom && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Flyer Examen de Becas por Navidad"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFlyerZoom(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setFlyerZoom(false)}
              aria-label="Cerrar flyer"
              className="absolute right-4 top-4 rounded-full bg-guinda p-2.5 text-dorado hover:bg-guinda-light"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={withBasePath("/img/examen-becas-navidad.webp")}
              alt="Flyer oficial Examen de Becas por Navidad"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-auto rounded-2xl shadow-2xl ring-2 ring-dorado"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de éxito del Examen de Becas */}
      <AnimatePresence>
        {successData && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="beca-exito-titulo"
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
                }}
                aria-label="Cerrar ventana"
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-dorado hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-gradient-to-r from-rojo-afiche via-guinda to-rojo-afiche px-6 py-7 text-center text-crema">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-dorado text-tinta shadow-lg">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="beca-exito-titulo"
                  className="mt-3 font-display text-3xl font-bold uppercase text-dorado"
                >
                  ¡Cupo reservado!
                </h3>
                <p className="mt-1 text-sm text-crema/90">
                  Examen de Becas por Navidad · Sábado 19 de Diciembre
                </p>

                <div className="mt-4 inline-block rounded-xl border-2 border-dorado bg-guinda-deep px-5 py-2">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-dorado-soft">
                    Código de Examen de Becas
                  </span>
                  <span className="font-mono text-2xl font-extrabold tracking-wider text-dorado">
                    {successData.result.codigoInscripcion}
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-6 text-sm">
                <div className="rounded-xl bg-crema-papel p-4 dark:bg-guinda-deep/70">
                  <p>
                    <strong>Postulante:</strong>{" "}
                    {successData.payload.nombresCompletos}
                  </p>
                  <p className="mt-1">
                    <strong>DNI:</strong> {successData.payload.dniEstudiante} ·{" "}
                    {successData.payload.gradoCondicion}
                  </p>
                  <p className="mt-1">
                    <strong>Sede del examen:</strong>{" "}
                    {successData.payload.sedeExamen}
                  </p>
                  <p className="mt-1">
                    <strong>Derecho de inscripción:</strong> S/ 1.00 (Yape{" "}
                    {siteConfig.contact.whatsappDisplayPrimary})
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hola Academia Flores, me inscribí al Examen de Becas por Navidad (Sábado 19 de Diciembre).\n• Código: ${successData.result.codigoInscripcion}\n• Postulante: ${successData.payload.nombresCompletos}\n• DNI: ${successData.payload.dniEstudiante}\n• Grado: ${successData.payload.gradoCondicion}\n• Colegio: ${successData.payload.colegio}\n• Sede: ${successData.payload.sedeExamen}\nAdjunto mi comprobante de Yape (S/ 1.00) para confirmar mi cupo.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <MessageCircle className="h-5 w-5" />
                  Enviar comprobante (S/ 1.00) por WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    reset();
                  }}
                  className="w-full rounded-full py-2 text-xs font-extrabold uppercase tracking-wider text-tinta-secundaria hover:text-guinda dark:text-crema/70 dark:hover:text-dorado"
                >
                  Registrar otro postulante
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
