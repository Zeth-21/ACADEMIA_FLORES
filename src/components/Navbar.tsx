"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/siteConfig";
import { SantaHat } from "./ChristmasDecor";

const NAV_LINKS = [
  { href: "#examen-becas", label: "Resultados Becas", highlight: true },
  { href: "#programas", label: "Programas", highlight: false },
  { href: "#ingresantes", label: "Ingresantes", highlight: false },
  { href: "#sedes", label: "Sedes", highlight: false },
  { href: "#faq", label: "Preguntas frecuentes", highlight: false },
  { href: "#inscripcion", label: "Inscripción", highlight: false },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-guinda/92 shadow-lg backdrop-blur-md border-b border-dorado/25"
          : "bg-guinda border-b border-guinda-light/40"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8"
      >
        {/* Logos Flores + texto con eslogan sutil + Logo Pluz con gorritos de Navidad */}
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 sm:gap-3 focus-visible:outline-dorado"
        >
          <div className="relative shrink-0">
            <SantaHat className="absolute -top-3.5 -left-2 z-10 h-7 w-7 -rotate-12" />
            <img
              src={siteConfig.brand.logo}
              alt={`Logo ${siteConfig.brand.name}`}
              width={48}
              height={48}
              className="h-11 w-11 rounded-full bg-white p-0.5 shadow-md ring-2 ring-dorado transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold uppercase tracking-wide text-crema sm:text-xl">
              Academia <span className="text-dorado">Flores</span>
            </span>
            <span className="hidden text-[10px] font-semibold tracking-wider text-crema/80 sm:block">
              {siteConfig.brand.resolution}
            </span>
            <span className="hidden text-[10px] italic tracking-wide text-dorado-soft/90 sm:block">
              «{siteConfig.brand.slogan}»
            </span>
          </div>
          <div className="relative shrink-0">
            <SantaHat className="absolute -top-3.5 -right-2 z-10 h-7 w-7 rotate-12" />
            <img
              src={withBasePath("/img/logo-pluz.webp")}
              alt="Logo Pluz Academias"
              width={48}
              height={48}
              className="h-11 w-11 rounded-full bg-white p-0.5 shadow-md ring-2 ring-dorado transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
            />
          </div>
        </a>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={
                  link.highlight
                    ? "rounded-full bg-rojo-afiche px-3.5 py-2 text-sm font-extrabold text-dorado ring-1 ring-dorado/60 transition hover:bg-rojo-dark"
                    : "rounded-lg px-3.5 py-2 text-sm font-bold text-crema/90 transition-colors hover:bg-guinda-light/60 hover:text-dorado"
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA escritorio con gorrito de Navidad + botón móvil */}
        <div className="flex items-center gap-2.5">
          <a
            href="#inscripcion"
            className="relative hidden sm:inline-flex items-center gap-1.5 rounded-full bg-dorado px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-tinta shadow-pill-gold transition-all hover:bg-dorado-soft active:translate-y-0.5 active:shadow-pill-gold-active"
          >
            <SantaHat className="absolute -top-3.5 -right-2 h-6 w-6 rotate-12" />
            Inscríbete
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-dorado/40 bg-guinda-dark/60 text-dorado transition hover:bg-guinda-light lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Barra de progreso de lectura */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-1 origin-left bg-gradient-to-r from-dorado via-dorado-soft to-rojo-afiche"
      />

      {/* Menú hamburguesa a pantalla completa en móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed inset-0 z-50 flex flex-col bg-guinda-deep/98 p-6 text-crema backdrop-blur-lg lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-dorado/20 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={siteConfig.brand.logo}
                  alt={siteConfig.brand.name}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full bg-white p-0.5 ring-2 ring-dorado"
                />
                <div>
                  <p className="font-display text-lg font-bold uppercase text-crema">
                    Academia <span className="text-dorado">Flores</span>
                  </p>
                  <p className="text-xs text-crema/75">
                    «{siteConfig.brand.slogan}»
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Cerrar menú"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-dorado/40 text-dorado hover:bg-guinda"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <ul className="mt-8 flex flex-1 flex-col gap-3">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-2xl border border-crema/10 bg-guinda/50 px-5 py-4 font-display text-xl font-bold uppercase tracking-wide text-crema transition hover:border-dorado hover:text-dorado"
                  >
                    {link.label}
                    <ArrowRight className="h-5 w-5 text-dorado" />
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 border-t border-dorado/20 pt-5">
              <a
                href="#inscripcion"
                onClick={() => setMobileOpen(false)}
                className="btn-gold w-full text-center"
              >
                Inscribirme al Verano 2027
                <ArrowRight className="h-5 w-5" />
              </a>
              <p className="flex items-center justify-center gap-2 text-xs font-semibold text-crema/80">
                <Phone className="h-3.5 w-3.5 text-dorado" />
                Informes: {siteConfig.contact.whatsappDisplayPrimary} /{" "}
                {siteConfig.contact.whatsappDisplaySecondary}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
