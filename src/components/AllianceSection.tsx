"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Handshake,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import { SantaHat, SnowCapEdge } from "./ChristmasDecor";

const PROPUESTA_PILARES = [
  {
    icon: BookOpen,
    text: "Formación rigurosa y sistemática en Ciencias y Letras.",
  },
  {
    icon: Users,
    text: "Plana docente especializada y plenamente comprometida con tus resultados.",
  },
  {
    icon: TrendingUp,
    text: "Seguimiento académico permanente y evaluación continua en cada etapa.",
  },
  {
    icon: Target,
    text: "Preparación estratégica enfocada en los procesos de admisión a la UNSCH y universidades del país.",
  },
  {
    icon: Award,
    text: "Formación cimentada en la disciplina, la constancia y la superación personal.",
  },
];

export function AllianceSection() {
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <section
      id="alianza"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      {/* Adornos navideños laterales sutiles */}
      <img
        src={withBasePath("/img/navidad-estrella.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-14 left-3 hidden w-20 opacity-85 drop-shadow-md 2xl:block"
      />
      <img
        src={withBasePath("/img/navidad-regalo.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-14 right-4 hidden w-20 opacity-85 drop-shadow-md 2xl:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Gran contenedor institucional estilo comunicado oficial Flores & Pluz */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-3xl border-4 border-dorado shadow-brutal-guinda"
          style={{
            background:
              "linear-gradient(125deg, #4B1322 0%, #612132 42%, #113C70 100%)",
          }}
        >
          {/* Borde de nieve acumulada */}
          <SnowCapEdge className="absolute left-0 top-0 z-10 opacity-95" />

          {/* Líneas doradas decorativas estilo comunicado oficial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-2xl border border-dorado/35"
          />

          <div className="relative z-10 px-5 pt-10 pb-8 sm:px-10 sm:pt-12 sm:pb-12">
            {/* Cabecera con ambos logos oficiales y badge */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-5 flex items-center justify-center gap-4 sm:gap-6">
                <img
                  src={siteConfig.brand.logo}
                  alt="Logo Academia Preuniversitaria Flores"
                  width={76}
                  height={76}
                  className="h-16 w-16 rounded-full bg-white p-1 shadow-xl ring-4 ring-dorado sm:h-20 sm:w-20"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-dorado text-tinta shadow-lg ring-4 ring-dorado/30">
                  <Handshake className="h-6 w-6" aria-hidden="true" />
                </div>
                <img
                  src={withBasePath("/img/logo-pluz.webp")}
                  alt="Logo Academia Preuniversitaria Pluz"
                  width={76}
                  height={76}
                  className="h-16 w-16 rounded-full bg-white p-1 shadow-xl ring-4 ring-dorado sm:h-20 sm:w-20"
                />
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-dorado px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-tinta shadow-md">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Comunicado Oficial · Alianza Estratégica
              </span>

              <h2
                className="mt-4 font-display font-bold uppercase leading-[1.05] tracking-tight text-crema"
                style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
              >
                Alianza Académica:{" "}
                <span className="text-dorado">Flores &amp; Pluz</span>
              </h2>

              <p className="mx-auto mt-3 max-w-3xl text-base font-semibold leading-relaxed text-crema/95 sm:text-xl">
                Dos instituciones referentes en Ayacucho,{" "}
                <strong className="text-dorado">una misma visión</strong>:
                formar estudiantes preparados para conquistar sus metas
                universitarias.
              </p>
            </div>

            {/* Contenido principal en 2 columnas grandes */}
            <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
              {/* Izquierda: Comunicado Oficial en grande + lightbox */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border-4 border-dorado/90 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Ampliar Comunicado Oficial de la Alianza Flores y Pluz"
                    className="group relative block w-full overflow-hidden rounded-xl text-left"
                  >
                    <img
                      src={withBasePath("/img/alianza-flores-pluz.webp")}
                      alt="Comunicado Oficial Alianza Académica Flores y Pluz - Ayacucho, 12 de diciembre de 2026"
                      loading="lazy"
                      className="w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-guinda-deep/90 px-3.5 py-1.5 text-xs font-extrabold text-dorado ring-1 ring-dorado/70 backdrop-blur-sm transition group-hover:bg-dorado group-hover:text-tinta">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Leer comunicado completo
                    </span>
                  </button>
                </div>
              </div>

              {/* Derecha: Texto embellecido y pilares de la propuesta */}
              <div className="space-y-5 text-crema lg:col-span-7">
                <div className="rounded-2xl border border-dorado/30 bg-black/25 p-5 sm:p-6 backdrop-blur-sm">
                  <p className="text-sm leading-relaxed text-crema/95 sm:text-base">
                    La <strong className="text-dorado">Academia Preuniversitaria Flores</strong> y la{" "}
                    <strong className="text-dorado">Academia Preuniversitaria Pluz</strong>{" "}
                    anuncian oficialmente una{" "}
                    <strong>alianza académica estratégica</strong> que une
                    experiencia, capacidades y visión educativa para elevar el
                    nivel de la preparación preuniversitaria en Ayacucho.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-crema/90 sm:text-base">
                    Impulsada por sus promotores,{" "}
                    <strong className="text-dorado-soft">Econ. Guzmán Flores</strong> y{" "}
                    <strong className="text-dorado-soft">Prof. Nelson Rojas Ore</strong>,
                    esta unión fortalece nuestras convocatorias del{" "}
                    <strong>Ciclo Verano 2027</strong> y{" "}
                    <strong>Ciclo Anual</strong>, potenciando tu ingreso a la{" "}
                    <strong>Universidad Nacional de San Cristóbal de Huamanga (UNSCH)</strong>{" "}
                    y a las mejores universidades del país.
                  </p>
                </div>

                {/* Frase destacada */}
                <div className="rounded-2xl border-l-4 border-dorado bg-dorado/15 px-5 py-4">
                  <p className="flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-dorado sm:text-xl">
                    <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
                    Unimos capacidades. Multiplicamos oportunidades.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-crema/90 sm:text-sm">
                    Creemos que la educación avanza cuando se suman voluntades,
                    experiencia y compromiso al servicio del talento joven.
                  </p>
                </div>

                {/* 5 Pilares de Nuestra Propuesta Académica */}
                <div>
                  <h3 className="mb-3 font-display text-lg font-bold uppercase tracking-wider text-dorado">
                    Nuestra Propuesta Académica
                  </h3>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {PROPUESTA_PILARES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li
                          key={item.text}
                          className="flex items-start gap-2.5 rounded-xl border border-crema/15 bg-white/10 p-3 text-xs leading-snug text-crema/95 sm:text-sm"
                        >
                          <Icon
                            className="mt-0.5 h-4 w-4 shrink-0 text-dorado"
                            aria-hidden="true"
                          />
                          <span>{item.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Cierre motivador + CTA */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-dorado/25 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-bold text-crema">
                      Estudiante: tu futuro universitario comienza con una decisión.
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-dorado-soft">
                      <CheckCircle2 className="h-4 w-4 text-dorado" aria-hidden="true" />
                      ¡Flores &amp; Pluz: juntos por tu ingreso universitario!
                    </p>
                  </div>

                  <a
                    href="#inscripcion"
                    className="btn-gold relative shrink-0"
                  >
                    <SantaHat className="absolute -top-3.5 -right-2 h-7 w-7 rotate-12" />
                    Inscribirme ahora
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox para leer el comunicado oficial a pantalla completa */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Comunicado Oficial Alianza Académica Flores y Pluz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Cerrar comunicado oficial"
              className="absolute right-4 top-4 rounded-full bg-guinda p-2.5 text-dorado hover:bg-guinda-light"
            >
              <X className="h-6 w-6" />
            </button>
            <img
              src={withBasePath("/img/alianza-flores-pluz.webp")}
              alt="Comunicado Oficial Alianza Académica Flores y Pluz"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-auto rounded-2xl shadow-2xl ring-2 ring-dorado"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
