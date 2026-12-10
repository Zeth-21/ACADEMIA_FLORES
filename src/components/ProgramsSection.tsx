"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  ProgramConfig,
  ProgramId,
  siteConfig,
  withBasePath,
} from "@/config/siteConfig";
import { PeekingGrinch, SantaHat, SnowCapEdge } from "./ChristmasDecor";

interface ProgramsSectionProps {
  onSelectProgram: (programId: ProgramId) => void;
  onOpenQuiz: () => void;
}

function ProgramCard({
  program,
  index,
  onSelectProgram,
}: {
  program: ProgramConfig;
  index: number;
  onSelectProgram: (programId: ProgramId) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 7, rotateY: x * 7 });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  const headerBg =
    program.accentColor === "guinda"
      ? "bg-guinda text-crema"
      : program.accentColor === "rojo"
      ? "bg-rojo-afiche text-crema"
      : "bg-guinda-dark text-crema";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 180ms ease-out",
      }}
      className="card-poster paper-texture flex h-full flex-col overflow-visible"
    >
      {/* Cinta adhesiva roja superior */}
      <span
        aria-hidden="true"
        className="tape-red -top-2.5 left-1/2 -translate-x-1/2 -rotate-2"
      />

      {/* Cabecera con nieve acumulada y altura uniforme */}
      <div
        className={`relative flex flex-col justify-between overflow-hidden rounded-t-[14px] p-6 pt-8 md:min-h-[285px] ${headerBg}`}
      >
        <SnowCapEdge className="absolute left-0 top-0 opacity-90" />
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-tinta">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {program.badge}
          </span>

          <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide sm:text-[28px]">
            {program.name}
          </h3>
          <p className="mt-1 text-sm text-crema/90">{program.targetAudience}</p>
        </div>

        {/* Precio y duración */}
        <div className="mt-5">
          <div className="flex flex-wrap items-end justify-between gap-2 border-t border-crema/20 pt-4">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-dorado-soft">
                Inversión
              </span>
              <span className="font-display text-4xl font-bold text-dorado">
                {program.priceLabel}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1.5 text-xs font-bold text-crema">
              <Clock className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
              {program.duration}
            </div>
          </div>

          {program.alumniDiscount > 0 && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-rojo-afiche px-3 py-1.5 text-xs font-extrabold text-crema ring-1 ring-dorado/60">
              <Tag className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
              Exalumnos: S/ {(program.price ?? 500) - program.alumniDiscount} hasta
              el {siteConfig.dates.alumniDiscountDeadlineLabel}
            </div>
          )}
        </div>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[15px] leading-relaxed text-tinta/90 dark:text-crema/90">
          {program.description}
        </p>

        <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-guinda dark:text-dorado">
          {program.schedule}
        </p>

        {/* Toggle móvil para detalles */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-guinda underline-offset-4 hover:underline dark:text-dorado md:hidden"
        >
          {expanded ? "Ocultar detalles" : "Ver qué incluye"}
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>

        <ul
          className={`mt-4 space-y-2.5 text-sm text-tinta/90 dark:text-crema/90 ${
            expanded ? "block" : "hidden md:block"
          }`}
        >
          {program.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-rojo-afiche dark:text-dorado"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => onSelectProgram(program.id)}
            className="btn-gold relative w-full"
          >
            <SantaHat className="absolute -top-3.5 -left-1.5 h-7 w-7 -rotate-12" />
            Inscribirme en {program.shortName}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProgramsSection({
  onSelectProgram,
  onOpenQuiz,
}: ProgramsSectionProps) {
  return (
    <section id="programas" className="relative overflow-hidden py-16 sm:py-24">
      {/* Adornos navideños laterales */}
      <img
        src={withBasePath("/img/navidad-arbol.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-12 left-3 hidden w-24 opacity-85 drop-shadow-md 2xl:block"
      />
      <img
        src={withBasePath("/img/navidad-corona.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-16 right-4 hidden w-24 opacity-85 drop-shadow-md 2xl:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <span className="relative inline-block rounded-full bg-guinda px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-dorado">
                <SantaHat className="absolute -top-3.5 -left-3 h-6 w-6 -rotate-12" />
                Oferta académica · {siteConfig.brand.cycleName}
              </span>
              <h2
                className="mt-3 font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
                style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
              >
                Elige el programa para tu meta
              </h2>
              <p className="mt-3 text-base text-tinta-secundaria dark:text-crema/80 sm:text-lg">
                Tres rutas diseñadas para potenciar tu rendimiento académico en
                Ayacucho. Al elegir tu programa, el formulario se adapta
                automáticamente.
              </p>
            </div>

            {/* El Grinch divertido cuidando las vacantes */}
            <PeekingGrinch
              side="right"
              caption="¡Que el Grinch no se robe tu vacante!"
              clickCaption="¡Grrr! ¡Inscríbete hoy antes del 27 de diciembre!"
              className="shrink-0"
            />
          </div>

          {/* Disparador del mini-test vocacional */}
          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-2 rounded-full border-2 border-guinda bg-crema-papel px-5 py-2.5 text-sm font-extrabold text-guinda shadow-brutal-gold-sm transition hover:-translate-y-0.5 hover:bg-dorado hover:text-tinta dark:border-dorado dark:bg-guinda-dark dark:text-dorado dark:hover:bg-dorado dark:hover:text-tinta"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              ¿No sabes cuál elegir? Haz el mini-test de 3 preguntas
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.programs.map((program, idx) => (
            <ProgramCard
              key={program.id}
              program={program}
              index={idx}
              onSelectProgram={onSelectProgram}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
