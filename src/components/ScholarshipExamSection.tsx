"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  FileSpreadsheet,
  Maximize2,
  Medal,
  MessageCircle,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, withBasePath } from "@/config/siteConfig";
import {
  ChristmasLightsGarland,
  SantaHat,
  SnowCapEdge,
} from "./ChristmasDecor";
import { TornPaperEdge } from "./TornPaperEdge";

interface TopWinner {
  rank: number;
  name: string;
  sede: string;
  score: string;
  benefit: "BECA COMPLETA" | "MEDIA BECA" | "CUARTO DE BECA";
}

const TOP_BENEFICIARIOS: TopWinner[] = [
  {
    rank: 1,
    name: "HUARACA RIVERA DANIEL",
    sede: "Jr. Sol",
    score: "795.652",
    benefit: "BECA COMPLETA",
  },
  {
    rank: 2,
    name: "VILCA YANCE ALVARO LIONEL",
    sede: "San Juan",
    score: "704.348",
    benefit: "MEDIA BECA",
  },
  {
    rank: 3,
    name: "NUÑEZ YANCE MARIANO",
    sede: "San Juan",
    score: "604.348",
    benefit: "MEDIA BECA",
  },
  {
    rank: 4,
    name: "CORDOVA SANTIAGO MAJU",
    sede: "San Juan",
    score: "534.783",
    benefit: "MEDIA BECA",
  },
  {
    rank: 5,
    name: "MENESES RODRIGUEZ ABEL",
    sede: "Jr. Sol",
    score: "526.087",
    benefit: "CUARTO DE BECA",
  },
  {
    rank: 6,
    name: "OCHOA TORREZ WALDEN",
    sede: "Cusco",
    score: "504.348",
    benefit: "CUARTO DE BECA",
  },
  {
    rank: 7,
    name: "GALINDO HUAMAN EDGARDO",
    sede: "San Juan",
    score: "495.652",
    benefit: "CUARTO DE BECA",
  },
  {
    rank: 8,
    name: "GUERRERO QUISPE SAMI",
    sede: "Cusco",
    score: "491.304",
    benefit: "CUARTO DE BECA",
  },
  {
    rank: 9,
    name: "JUSCAMAITA HUALLPA MILAGROS",
    sede: "Enace",
    score: "486.957",
    benefit: "CUARTO DE BECA",
  },
];

const RESULT_SHEETS = [
  {
    id: 1,
    label: "Hoja 1 de 3 · Puestos 1 al 15 (Becas y Primeros Puestos)",
    shortLabel: "Hoja 1 (1–15)",
    src: withBasePath("/img/resultados-becas-1.webp"),
    downloadName: "Resultados_Examen_Becas_Hoja1_Puestos_1_al_15.webp",
  },
  {
    id: 2,
    label: "Hoja 2 de 3 · Puestos 16 al 30 (Descuento Exclusivo)",
    shortLabel: "Hoja 2 (16–30)",
    src: withBasePath("/img/resultados-becas-2.webp"),
    downloadName: "Resultados_Examen_Becas_Hoja2_Puestos_16_al_30.webp",
  },
  {
    id: 3,
    label: "Hoja 3 de 3 · Puestos 31 al 45 (Descuento Exclusivo)",
    shortLabel: "Hoja 3 (31–45)",
    src: withBasePath("/img/resultados-becas-3.webp"),
    downloadName: "Resultados_Examen_Becas_Hoja3_Puestos_31_al_45.webp",
  },
];

export function ScholarshipExamSection() {
  const [activeView, setActiveView] = useState<"all" | 1 | 2 | 3>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleSheets =
    activeView === "all"
      ? RESULT_SHEETS
      : RESULT_SHEETS.filter((s) => s.id === activeView);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + RESULT_SHEETS.length) % RESULT_SHEETS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % RESULT_SHEETS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const firstPlace = TOP_BENEFICIARIOS[0];
  const otherWinners = TOP_BENEFICIARIOS.slice(1);

  const waClaimUrl = buildWhatsAppUrl(
    "Hola Academia Flores, aparezco en los Resultados Oficiales del Examen de Becas por Navidad (Sábado 19 de Diciembre) y deseo hacer efectivo mi beneficio para el Ciclo Verano 2027."
  );

  return (
    <section
      id="examen-becas"
      className="relative overflow-hidden bg-gradient-to-b from-guinda-deep via-guinda to-guinda-dark text-crema"
    >
      {/* Fondo sutil navideño */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-cover bg-bottom opacity-20 mix-blend-luminosity"
        style={{
          backgroundImage: `url('${withBasePath("/img/navidad-fondo-arboles.webp")}')`,
        }}
      />

      {/* Adornos navideños laterales */}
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

      {/* Luces navideñas parpadeantes */}
      <ChristmasLightsGarland className="relative z-10" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        {/* Encabezado celebratorio */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-3 inline-flex flex-wrap items-center justify-center gap-2">
            <span className="relative inline-flex items-center gap-1.5 rounded-full bg-rojo-afiche px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-crema ring-2 ring-dorado/80 shadow-md">
              <SantaHat className="absolute -top-4 -left-3 h-7 w-7 -rotate-12" />
              <Trophy className="h-4 w-4 text-dorado" aria-hidden="true" />
              Resultados Oficiales · Sábado 19 de Diciembre
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-tinta">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              45 Postulantes Premiados
            </span>
          </div>

          <h2
            className="font-display font-bold uppercase leading-[1.05] tracking-tight text-crema"
            style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
          >
            Resultados del{" "}
            <span className="text-dorado">Examen de Becas</span>
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-crema/90 sm:text-lg">
            <strong className="text-dorado">
              ¡Felicitaciones a cada estudiante que demostró su talento!
            </strong>{" "}
            Reconocemos el esfuerzo, la disciplina y la preparación de todos los
            participantes del <strong>Examen de Becas por Navidad</strong>.
            Consulta aquí el cuadro de honor y las{" "}
            <strong>3 listas oficiales completas</strong>.
          </p>
        </div>

        {/* CUADRO DE HONOR: TOP 9 BECARIOS */}
        <div className="mt-10 rounded-3xl border-2 border-dorado/50 bg-guinda-deep/85 p-5 shadow-2xl backdrop-blur-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dorado/25 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dorado text-tinta shadow">
                <Crown className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-dorado">
                  Top Beneficiarios de Becas
                </h3>
                <p className="text-xs text-crema/80">
                  1 Beca Completa · 3 Medias Becas · 5 Cuartos de Beca · Puestos 10 al 45: Descuento Exclusivo
                </p>
              </div>
            </div>
          </div>

          {/* 1er Puesto — BECA COMPLETA destacado */}
          <div className="relative mt-5 overflow-hidden rounded-2xl border-2 border-dorado bg-gradient-to-r from-dorado/25 via-rojo-afiche/30 to-dorado/20 p-4 sm:p-5">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dorado font-display text-2xl font-bold text-tinta shadow-lg ring-4 ring-dorado/30">
                  1°
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-guinda px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-dorado ring-1 ring-dorado">
                    <Crown className="h-3 w-3" aria-hidden="true" />
                    {firstPlace.benefit}
                  </span>
                  <p className="mt-1 font-display text-xl font-bold uppercase text-crema sm:text-2xl">
                    {firstPlace.name}
                  </p>
                  <p className="text-xs font-bold text-dorado-soft">
                    Sede: {firstPlace.sede}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-guinda-deep/90 px-4 py-2 text-right ring-1 ring-dorado/50">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-dorado-soft">
                  Nota Final
                </span>
                <span className="font-display text-2xl font-bold text-dorado">
                  {firstPlace.score}
                </span>
              </div>
            </div>
          </div>

          {/* Puestos 2 al 9 (Medias Becas y Cuartos de Beca) */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherWinners.map((w) => {
              const isMedia = w.benefit === "MEDIA BECA";
              return (
                <div
                  key={w.rank}
                  className="flex flex-col justify-between rounded-2xl border border-dorado/25 bg-guinda/60 p-3.5 transition hover:border-dorado/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-display text-lg font-bold text-dorado">
                      <Medal className="h-4 w-4" aria-hidden="true" />
                      {w.rank}° Puesto
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                        isMedia
                          ? "bg-dorado text-tinta"
                          : "bg-[#0E7490] text-white"
                      }`}
                    >
                      {w.benefit}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-extrabold leading-snug text-crema">
                    {w.name}
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-crema/10 pt-2 text-xs">
                    <span className="text-crema/75">Sede: {w.sede}</span>
                    <span className="font-mono font-extrabold text-dorado">
                      {w.score}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LISTAS OFICIALES COMPLETAS EN TAMAÑO GRANDE */}
        <div className="mt-12">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <FileSpreadsheet className="h-6 w-6 text-dorado" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold uppercase text-crema sm:text-3xl">
                Listas Oficiales Completas (Puestos 1 al 45)
              </h3>
            </div>

            {/* Selector rápido de hojas */}
            <div
              role="tablist"
              aria-label="Seleccionar hoja de resultados"
              className="flex flex-wrap justify-center gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === "all"}
                onClick={() => setActiveView("all")}
                className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
                  activeView === "all"
                    ? "bg-dorado text-tinta shadow-md"
                    : "border border-dorado/40 bg-guinda-deep/80 text-crema hover:border-dorado"
                }`}
              >
                Ver las 3 hojas
              </button>
              {RESULT_SHEETS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={activeView === s.id}
                  onClick={() => setActiveView(s.id as 1 | 2 | 3)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
                    activeView === s.id
                      ? "bg-dorado text-tinta shadow-md"
                      : "border border-dorado/40 bg-guinda-deep/80 text-crema hover:border-dorado"
                  }`}
                >
                  {s.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-2 text-center text-xs font-semibold text-dorado-soft sm:text-left sm:text-sm">
            Toca cualquier hoja para abrirla en pantalla completa o descárgala en alta calidad.
          </p>

          {/* Hojas renderizadas GRANDES y COMPLETAS (sin recortes) */}
          <div className="mt-6 space-y-8">
            {visibleSheets.map((sheet) => {
              const globalIndex = RESULT_SHEETS.findIndex((s) => s.id === sheet.id);
              return (
                <motion.article
                  key={sheet.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border-4 border-dorado bg-white shadow-2xl"
                >
                  <SnowCapEdge className="absolute left-0 top-0 z-10 opacity-90" />

                  {/* Barra superior de cada hoja */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-guinda-deep px-4 py-3 pt-5 text-crema sm:px-6">
                    <span className="flex items-center gap-2 font-display text-base font-bold uppercase text-dorado sm:text-lg">
                      <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                      {sheet.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(globalIndex)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3.5 py-1.5 text-xs font-extrabold uppercase text-tinta transition hover:bg-dorado-soft"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Ampliar
                      </button>
                      <a
                        href={sheet.src}
                        download={sheet.downloadName}
                        className="inline-flex items-center gap-1.5 rounded-full border border-dorado/60 bg-guinda px-3.5 py-1.5 text-xs font-extrabold uppercase text-dorado transition hover:bg-guinda-light"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Descargar
                      </a>
                    </div>
                  </div>

                  {/* Imagen completa en tamaño grande y nítido */}
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(globalIndex)}
                    aria-label={`Ampliar ${sheet.label}`}
                    className="block w-full bg-white text-left focus-visible:outline-dorado"
                  >
                    <img
                      src={sheet.src}
                      alt={sheet.label}
                      loading={sheet.id === 1 ? "eager" : "lazy"}
                      className="h-auto w-full object-contain"
                    />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* CTA para hacer efectivo el beneficio */}
        <div className="mx-auto mt-12 max-w-4xl rounded-3xl border-2 border-dorado bg-guinda-deep/90 p-6 text-center shadow-xl sm:p-8">
          <h3 className="font-display text-2xl font-bold uppercase text-dorado sm:text-3xl">
            ¿Apareces en la lista? ¡Haz efectivo tu beneficio hoy!
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-crema/90 sm:text-base">
            Ya sea que obtuviste <strong>Beca Completa, Media Beca, Cuarto de Beca o Descuento Exclusivo</strong>,
            escríbenos por WhatsApp o completa tu inscripción al{" "}
            <strong>Ciclo Verano 2027</strong> para asegurar tu vacante.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={waClaimUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold relative"
            >
              <SantaHat className="absolute -top-4 -left-2 h-7 w-7 -rotate-12" />
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Validar mi beca por WhatsApp
            </a>
            <a href="#inscripcion" className="btn-outline-cream">
              Inscribirme al Verano 2027
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Borde inferior de papel rasgado */}
      <TornPaperEdge
        fillClass="fill-crema dark:fill-guinda-deep"
        className="relative z-10 -mb-px"
      />

      {/* Lightbox a pantalla completa con flechas */}
      <AnimatePresence>
        {lightboxIdx !== null && RESULT_SHEETS[lightboxIdx] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={RESULT_SHEETS[lightboxIdx].label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm sm:p-6"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar visor"
              className="absolute right-4 top-4 z-10 rounded-full bg-guinda p-2.5 text-dorado hover:bg-guinda-light"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Hoja anterior"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-guinda/90 p-3 text-dorado hover:bg-guinda-light sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Hoja siguiente"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-guinda/90 p-3 text-dorado hover:bg-guinda-light sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[94vh] max-w-4xl overflow-y-auto rounded-2xl bg-guinda-deep p-2.5 text-center shadow-2xl ring-2 ring-dorado"
            >
              <img
                src={RESULT_SHEETS[lightboxIdx].src}
                alt={RESULT_SHEETS[lightboxIdx].label}
                className="mx-auto max-h-[82vh] w-auto rounded-xl object-contain"
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-crema">
                <span className="font-bold text-dorado">
                  {RESULT_SHEETS[lightboxIdx].label}
                </span>
                <a
                  href={RESULT_SHEETS[lightboxIdx].src}
                  download={RESULT_SHEETS[lightboxIdx].downloadName}
                  className="inline-flex items-center gap-1 rounded-full bg-dorado px-3 py-1 font-extrabold text-tinta"
                >
                  <Download className="h-3.5 w-3.5" />
                  Descargar
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
