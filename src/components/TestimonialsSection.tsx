"use client";

import { Quote } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

/**
 * Solo muestra testimonios reales agregados en siteConfig.testimonials.
 * Si el arreglo está vacío, la sección se oculta automáticamente.
 */
export function TestimonialsSection() {
  if (siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonios" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-guinda px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-dorado">
            Voces reales
          </span>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
            style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
          >
            Lo que dicen nuestros estudiantes
          </h2>
        </div>

        <div className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {siteConfig.testimonials.map((t) => (
            <article
              key={t.id}
              className="card-poster paper-texture min-w-[290px] max-w-[380px] flex-1 shrink-0 snap-start p-6"
            >
              <Quote
                className="h-8 w-8 text-dorado-dark"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm leading-relaxed text-tinta/90 dark:text-crema/90">
                “{t.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-guinda/15 pt-4 dark:border-dorado/20">
                <img
                  src={t.photo}
                  alt={t.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-dorado"
                />
                <div>
                  <p className="font-bold text-tinta dark:text-crema">
                    {t.name}
                  </p>
                  <p className="text-xs font-semibold text-guinda dark:text-dorado">
                    {t.career} · {t.university} ({t.year})
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
