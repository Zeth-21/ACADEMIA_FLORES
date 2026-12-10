"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  PlayCircle,
  Trophy,
  X,
} from "lucide-react";
import { siteConfig, withBasePath } from "@/config/siteConfig";

const FILTERS = ["Todos", "UNSCH", "Escolar"] as const;

export function IngresantesSection() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("Todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery =
    activeFilter === "Todos"
      ? siteConfig.gallery
      : siteConfig.gallery.filter((item) => item.university === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredGallery.length) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="ingresantes" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-guinda px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-dorado">
            Orgullo Flores · Resultados Reales
          </span>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
            style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
          >
            Nuestros Ingresantes y Galería
          </h2>
          <p className="mt-3 text-base text-tinta-secundaria dark:text-crema/80 sm:text-lg">
            Primeros puestos en la UNSCH y universidades del país. Conoce a los
            estudiantes que confiaron en nuestra preparación.
          </p>
        </div>

        {/* Plana de ingresantes destacada enmarcada en papel rasgado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="card-poster paper-texture relative p-3.5 sm:p-4">
              <span
                aria-hidden="true"
                className="tape-red -top-3 left-8 -rotate-6"
              />
              <span
                aria-hidden="true"
                className="tape-red -top-3 right-8 rotate-6"
              />
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("Todos");
                  setLightboxIndex(0);
                }}
                className="group relative block w-full overflow-hidden rounded-xl text-left"
                aria-label="Ampliar afiche oficial de ingresantes"
              >
                <img
                  src={withBasePath("/img/ingresantes-2027.webp")}
                  alt="Plana de ingresantes Academia Preuniversitaria Flores"
                  loading="lazy"
                  className="w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-guinda/90 px-3 py-1.5 text-xs font-bold text-dorado backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Ver en grande
                </span>
              </button>
            </div>
          </div>

          {/* Lista de primeros puestos e ingresantes reales del afiche */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-guinda text-dorado">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-crema">
                  Cuadro de Honor Destacado
                </h3>
                <p className="text-xs font-semibold text-tinta-secundaria dark:text-crema/75">
                  Ingresantes verificados en nuestro afiche institucional
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {siteConfig.ingresantesDestacados.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-guinda/15 bg-crema-papel p-3.5 shadow-sm dark:border-dorado/20 dark:bg-guinda-dark/80"
                >
                  <Award
                    className="mt-0.5 h-5 w-5 shrink-0 text-rojo-afiche dark:text-dorado"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-bold leading-snug text-tinta dark:text-crema">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-guinda dark:text-dorado">
                      {item.career} · {item.university}
                    </p>
                    {item.achievement && (
                      <span className="mt-1 inline-block rounded-md bg-dorado/30 px-2 py-0.5 text-[11px] font-extrabold text-tinta dark:bg-dorado dark:text-tinta">
                        {item.achievement}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Carrusel de galería con scroll-snap + filtros */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-bold uppercase text-guinda dark:text-crema">
              Galería Institucional y Afiches
            </h3>
            <div
              role="tablist"
              aria-label="Filtrar galería"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider transition ${
                    activeFilter === filter
                      ? "bg-guinda text-dorado shadow-sm"
                      : "border border-guinda/20 bg-crema-papel text-tinta hover:border-guinda dark:border-dorado/25 dark:bg-guinda-dark dark:text-crema"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative min-w-[270px] max-w-[320px] flex-1 shrink-0 snap-start overflow-hidden rounded-2xl border-2 border-guinda/20 bg-crema-papel text-left shadow-brutal-gold-sm transition hover:-translate-y-1 dark:border-dorado/30 dark:bg-guinda-dark"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-guinda-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 right-2.5 rounded-full bg-guinda/90 p-2 text-dorado opacity-90 transition group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-rojo-afiche dark:text-dorado">
                    {item.university} · {item.year}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold uppercase text-guinda dark:text-crema">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-tinta-secundaria dark:text-crema/75">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Fase 2: Espacio reservado para Video Testimonial (desactivado por defecto) */}
        {siteConfig.features.enableVideoTestimonials && (
          <div className="mt-16 rounded-2xl border-2 border-dashed border-guinda/30 bg-crema-papel p-8 text-center dark:border-dorado/30 dark:bg-guinda-dark">
            <PlayCircle className="mx-auto h-12 w-12 text-guinda dark:text-dorado" />
            <h3 className="mt-3 font-display text-2xl font-bold uppercase text-guinda dark:text-crema">
              Video Testimoniales (Fase 2)
            </h3>
            <p className="mt-1 text-sm text-tinta-secundaria dark:text-crema/80">
              Espacio preparado para videos de ingresantes y padres de familia.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox accesible con navegación por teclado */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={filteredGallery[lightboxIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar imagen"
              className="absolute right-4 top-4 rounded-full bg-guinda p-2.5 text-dorado transition hover:bg-guinda-light"
            >
              <X className="h-6 w-6" />
            </button>

            {filteredGallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Imagen anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-guinda/90 p-3 text-dorado transition hover:bg-guinda-light sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Siguiente imagen"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-guinda/90 p-3 text-dorado transition hover:bg-guinda-light sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-guinda-deep p-3 text-center shadow-2xl ring-2 ring-dorado/40"
            >
              <img
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                className="mx-auto max-h-[75vh] w-auto rounded-xl object-contain"
              />
              <div className="mt-3 px-2 pb-1 text-crema">
                <p className="font-display text-lg font-bold uppercase text-dorado">
                  {filteredGallery[lightboxIndex].title}
                </p>
                <p className="text-xs text-crema/80">
                  {filteredGallery[lightboxIndex].subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
