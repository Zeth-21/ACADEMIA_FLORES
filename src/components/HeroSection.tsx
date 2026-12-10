"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Flame,
  Sparkles,
} from "lucide-react";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import { ReindeerAccent, SantaHat, SnowCapEdge } from "./ChristmasDecor";
import { TornPaperEdge } from "./TornPaperEdge";

function AnimatedCounter({
  value,
  suffix = "",
  placeholder,
}: {
  value: number | null;
  suffix?: string;
  placeholder: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || value === null) return;
    let rafId = 0;
    const duration = value >= 50 ? 2800 : 1800;

    const timeoutId = window.setTimeout(() => {
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 2.5);
        setDisplay(Math.round(eased * value));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [inView, value]);

  if (value === null) {
    return (
      <span
        ref={ref}
        className="font-display text-xl font-bold tracking-tight text-dorado sm:text-2xl"
      >
        {placeholder}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className="font-display text-4xl font-bold tracking-tight text-dorado drop-shadow-[0_2px_8px_rgba(252,200,3,0.35)] sm:text-5xl lg:text-[54px]"
    >
      {display}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax sutil en escritorio
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    if (siteConfig.features.enableHeroVideo) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % siteConfig.heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative overflow-hidden bg-guinda text-crema"
    >
      {/* Fondo con slider de fotos (crossfade + Ken Burns) o video (Fase 2) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 z-0"
        aria-hidden="true"
      >
        {siteConfig.features.enableHeroVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={siteConfig.features.heroVideoPoster}
            className="h-full w-full object-cover"
          >
            <source src={siteConfig.features.heroVideoSrc} type="video/mp4" />
          </video>
        ) : (
          <AnimatePresence mode="sync">
            <motion.img
              key={siteConfig.heroSlides[currentSlide].src}
              src={siteConfig.heroSlides[currentSlide].src}
              alt={siteConfig.heroSlides[currentSlide].alt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1.12 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: 6.5, ease: "linear" },
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        )}

        {/* Overlay guinda institucional para contraste WCAG AA */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(61,18,32,0.88) 0%, rgba(97,33,50,0.78) 55%, rgba(181,18,27,0.72) 100%)",
          }}
        />
      </motion.div>

      {/* Contenido principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Columna izquierda */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {/* Badge inclinado estilo afiche */}
              <motion.span
                initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, rotate: -2, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-lg bg-dorado px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wider text-tinta shadow-brutal-red sm:text-base"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {siteConfig.brand.cycleName}
              </motion.span>

              {siteConfig.features.showUrgencyBadge && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-dorado/60 bg-rojo-afiche/90 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-crema">
                  <Flame className="h-3.5 w-3.5 text-dorado" aria-hidden="true" />
                  Vacantes limitadas
                </span>
              )}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display font-bold uppercase leading-[1.03] tracking-tight text-crema"
              style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
            >
              Ven y sé parte de{" "}
              <span className="relative inline-block text-dorado">
                nuestra historia
                <svg
                  viewBox="0 0 280 14"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full text-dorado/85"
                >
                  <path
                    d="M3 10 C 70 2, 190 2, 277 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-crema/90 sm:text-lg"
            >
              <strong className="text-dorado">
                «{siteConfig.brand.slogan}»
              </strong>{" "}
              — Prepárate en Ayacucho para ingresar a la UNSCH, destacar en tu
              colegio o postular al COAR con nuestra plana de 21 docentes
              especialistas, simulacros tipo admisión y acceso al Sistema
              Académico.
            </motion.p>

            {/* Chips de inicio y resolución */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 flex flex-wrap gap-3 text-xs font-bold text-crema/90 sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-guinda-dark/70 px-3.5 py-1.5 ring-1 ring-crema/20">
                <Calendar className="h-4 w-4 text-dorado" aria-hidden="true" />
                Inicios: {siteConfig.dates.classesStartLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-guinda-dark/70 px-3.5 py-1.5 ring-1 ring-crema/20">
                <Award className="h-4 w-4 text-dorado" aria-hidden="true" />
                {siteConfig.brand.dreaText}
              </span>
            </motion.div>

            {/* Botones CTA con gorrito de Navidad */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a href="#inscripcion" className="btn-gold relative text-center">
                <SantaHat className="absolute -top-4 -left-2.5 h-8 w-8 -rotate-12" />
                Inscribirme ahora
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href="#programas" className="btn-outline-cream relative text-center">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                Ir a programas
              </a>
            </motion.div>

            {/* Detalle navideño sutil de reno */}
            <div className="mt-4 hidden items-center gap-2 text-dorado/80 sm:flex">
              <ReindeerAccent className="h-10 w-20 text-dorado/85" />
              <span className="text-xs font-bold tracking-wide text-dorado-soft/90">
                Edición Navideña · ¡Felices Fiestas, futuro cachimbo!
              </span>
            </div>
          </div>

          {/* Columna derecha: Tarjeta afiche con logo + afiche oficial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative mx-auto max-w-md rounded-2xl border-4 border-crema bg-crema-papel p-3 text-tinta shadow-brutal-gold">
              {/* Cinta adhesiva roja en esquinas */}
              <span
                aria-hidden="true"
                className="tape-red -top-3 left-6 -rotate-6"
              />
              <span
                aria-hidden="true"
                className="tape-red -top-3 right-6 rotate-6"
              />

              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={withBasePath("/img/ingresantes-2027.webp")}
                  alt="Afiche oficial de ingresantes Academia Preuniversitaria Flores Verano 2027"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-guinda/95 p-3 text-crema backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={siteConfig.brand.logo}
                      alt={siteConfig.brand.name}
                      width={46}
                      height={46}
                      className="h-11 w-11 shrink-0 rounded-full bg-white p-0.5 ring-2 ring-dorado"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold uppercase text-dorado">
                        Primeros Puestos UNSCH
                      </p>
                      <p className="truncate text-xs text-crema/90">
                        Obstetricia, Derecho, Ing. Agroindustrial y más
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contadores animados más grandes con temática navideña */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {siteConfig.heroStats.map((stat) => (
            <div
              key={stat.label}
              className="group relative flex min-h-[140px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dorado/45 bg-gradient-to-b from-guinda-dark/90 to-guinda-deep/90 px-5 py-7 pt-9 text-center shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-dorado hover:shadow-brutal-gold-sm sm:min-h-[164px] sm:px-6 sm:py-8 sm:pt-10"
            >
              {/* Borde de nieve acumulada */}
              <SnowCapEdge className="absolute left-0 top-0 opacity-95" />

              {/* Brillo navideño sutil en la base */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 h-1 rounded-t-full bg-gradient-to-r from-rojo-afiche via-dorado to-rojo-afiche opacity-80"
              />

              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                placeholder={stat.placeholder}
              />
              <p className="mt-2 text-sm font-bold leading-snug text-crema/95 sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Indicadores del slider */}
        {!siteConfig.features.enableHeroVideo && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {siteConfig.heroSlides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Ver imagen de portada ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide
                    ? "w-8 bg-dorado"
                    : "w-2.5 bg-crema/40 hover:bg-crema/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Borde inferior de papel rasgado */}
      <TornPaperEdge
        fillClass="fill-crema dark:fill-guinda-deep"
        className="relative z-10 -mb-px"
      />
    </section>
  );
}
