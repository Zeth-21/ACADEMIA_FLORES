"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Map, MapPin } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import { PeekingGrinch } from "./ChristmasDecor";

export function SedesSection() {
  const [activeTab, setActiveTab] = useState<
    "preuniversitario" | "escolar_coar"
  >("preuniversitario");
  const [openMapId, setOpenMapId] = useState<string | null>(null);

  const sedes = siteConfig.sedes.filter((s) => s.group === activeTab);

  return (
    <section
      id="sedes"
      className="relative overflow-hidden py-16 sm:py-24 bg-crema-papel/60 dark:bg-guinda-dark/40"
    >
      {/* Adornos navideños colgantes y laterales */}
      <img
        src={withBasePath("/img/navidad-esferas.webp")}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="ornament-sway pointer-events-none absolute -top-2 left-3 hidden w-24 opacity-85 drop-shadow-md xl:block"
      />
      <div className="pointer-events-auto absolute top-6 right-4 z-10 hidden xl:block">
        <PeekingGrinch
          side="right"
          caption="¡Ubica tu sede más cercana!"
          clickCaption="¡Tenemos 6 sedes listas en Ayacucho!"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-guinda px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-dorado">
            Ubicaciones en Ayacucho
          </span>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
            style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
          >
            Nuestras Sedes
          </h2>
          <p className="mt-3 text-base text-tinta-secundaria dark:text-crema/80 sm:text-lg">
            Elige la sede más cercana a tu casa según el programa que deseas
            cursar.
          </p>

          {/* Tabs de sedes */}
          <div
            role="tablist"
            aria-label="Grupos de sedes"
            className="mt-7 inline-flex rounded-full border-2 border-guinda/20 bg-crema p-1.5 shadow-sm dark:border-dorado/30 dark:bg-guinda-deep"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "preuniversitario"}
              onClick={() => {
                setActiveTab("preuniversitario");
                setOpenMapId(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition ${
                activeTab === "preuniversitario"
                  ? "bg-guinda text-dorado shadow-md"
                  : "text-tinta hover:text-guinda dark:text-crema/80 dark:hover:text-dorado"
              }`}
            >
              Preuniversitario (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "escolar_coar"}
              onClick={() => {
                setActiveTab("escolar_coar");
                setOpenMapId(null);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition ${
                activeTab === "escolar_coar"
                  ? "bg-guinda text-dorado shadow-md"
                  : "text-tinta hover:text-guinda dark:text-crema/80 dark:hover:text-dorado"
              }`}
            >
              Escolar y COAR (3)
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {sedes.map((sede, index) => (
            <motion.article
              key={sede.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="card-poster overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-guinda-dark">
                <img
                  src={sede.image}
                  alt={`${sede.name} - ${sede.reference}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-guinda/90 px-3 py-1 text-xs font-extrabold text-dorado">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Sede {index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold uppercase text-guinda dark:text-crema">
                  {sede.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-tinta-secundaria dark:text-crema/80">
                  {sede.reference}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href={sede.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-guinda flex-1 py-2.5 text-xs"
                  >
                    Cómo llegar
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMapId(openMapId === sede.id ? null : sede.id)
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-guinda/25 px-3.5 py-2 text-xs font-extrabold text-guinda transition hover:border-guinda hover:bg-guinda/5 dark:border-dorado/30 dark:text-dorado"
                  >
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    {openMapId === sede.id ? "Ocultar" : "Mapa"}
                  </button>
                </div>

                {openMapId === sede.id && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-guinda/20">
                    <iframe
                      title={`Mapa de ${sede.name}`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(
                        sede.mapsQuery
                      )}&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-48 w-full border-0"
                    />
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
