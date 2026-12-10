"use client";

import { motion } from "framer-motion";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import { ChristmasLightsGarland, SnowCapEdge } from "./ChristmasDecor";
import { TornPaperEdge } from "./TornPaperEdge";

export function WhyFloresSection() {
  return (
    <section
      id="beneficios"
      className="relative bg-guinda text-crema overflow-hidden"
    >
      {/* Fondo ambiental de árboles de Navidad con overlay guinda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-bottom opacity-20"
        style={{
          backgroundImage: `url('${withBasePath("/img/navidad-fondo-arboles.webp")}')`,
        }}
      />

      {/* Adornos navideños a los costados */}
      <img
        src={withBasePath("/img/navidad-estrella.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute top-24 left-4 z-10 hidden w-20 opacity-85 drop-shadow-lg 2xl:block"
      />
      <img
        src={withBasePath("/img/navidad-baston.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute bottom-20 right-5 z-10 hidden w-20 opacity-85 drop-shadow-lg 2xl:block"
      />

      <TornPaperEdge
        flip
        fillClass="fill-crema dark:fill-guinda-deep"
        className="relative z-10 -mt-px"
      />

      <ChristmasLightsGarland className="relative z-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-dorado px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-tinta">
            Nuestra metodología
          </span>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-crema"
            style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
          >
            ¿Por qué elegir <span className="text-dorado">Academia Flores</span>?
          </h2>
          <p className="mt-3 text-base text-crema/85 sm:text-lg">
            Combinamos exigencia académica, acompañamiento cercano a los padres
            y tecnología educativa para que tu preparación dé resultados reales.
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.benefits.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-dorado/35 bg-guinda-dark/90 shadow-lg transition-all duration-200 hover:-translate-y-1.5 hover:border-dorado hover:shadow-brutal-gold-sm"
            >
              {/* Borde de nieve navideña sobre cada tarjeta */}
              <SnowCapEdge className="absolute left-0 top-0 z-20 opacity-95" />

              {/* Imagen 4:3 limpia de la tarjeta */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-guinda-deep">
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-guinda-dark/80 to-transparent"
                />
              </div>

              {/* Texto del cuadro */}
              <div className="flex flex-1 flex-col p-5 pt-4">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-crema group-hover:text-dorado transition-colors">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-crema/85 sm:text-[15px]">
                  {benefit.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <TornPaperEdge
        fillClass="fill-crema dark:fill-guinda-deep"
        className="-mb-px"
      />
    </section>
  );
}
