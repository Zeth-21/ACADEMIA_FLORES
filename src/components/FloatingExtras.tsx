"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Cookie, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/siteConfig";

const COOKIE_KEY = "flores_cookies_ok_v1";

export function FloatingExtras() {
  const [showTop, setShowTop] = useState(false);
  const [showCookie, setShowCookie] = useState(false);
  const [haloPos, setHaloPos] = useState({ x: -200, y: -200, active: false });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      if (!localStorage.getItem(COOKIE_KEY)) {
        setShowCookie(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Halo dorado sutil en escritorio (desactivado si prefers-reduced-motion o dispositivo táctil)
  useEffect(() => {
    if (!siteConfig.features.showCursorHalo) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFinePointer || prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      setHaloPos({ x: e.clientX, y: e.clientY, active: true });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const acceptCookies = () => {
    try {
      localStorage.setItem(COOKIE_KEY, "1");
    } catch {
      // ignore
    }
    setShowCookie(false);
  };

  const waUrl = buildWhatsAppUrl(
    `Hola Academia Flores, tengo una consulta sobre las inscripciones del ${siteConfig.brand.cycleName}.`
  );

  return (
    <>
      {/* Halo dorado sutil de cursor en escritorio */}
      {haloPos.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-30 hidden h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl transition-transform duration-150 lg:block"
          style={{
            left: haloPos.x,
            top: haloPos.y,
            background:
              "radial-gradient(circle, rgba(252,200,3,0.55) 0%, rgba(252,200,3,0) 70%)",
          }}
        />
      )}

      {/* Botones flotantes derecha: Volver arriba + WhatsApp */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dorado bg-guinda text-dorado shadow-lg transition hover:-translate-y-0.5 hover:bg-guinda-light"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <div className="group relative flex items-center">
          <span className="pointer-events-none mr-2.5 hidden rounded-full bg-guinda-dark px-3.5 py-1.5 text-xs font-extrabold text-dorado shadow-md ring-1 ring-dorado/40 sm:inline-block">
            ¿Dudas? Escríbenos
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp a Academia Flores"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-4 ring-white/80 transition hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring"
            />
            <MessageCircle className="relative h-7 w-7" />
          </a>
        </div>
      </div>

      {/* Banner de cookies y Ley 29733 */}
      {showCookie && (
        <div
          role="region"
          aria-label="Aviso de cookies y privacidad"
          className="fixed bottom-4 left-4 right-20 z-40 max-w-md rounded-2xl border-2 border-dorado/50 bg-guinda-deep/95 p-4 text-xs text-crema shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            <Cookie
              className="mt-0.5 h-5 w-5 shrink-0 text-dorado"
              aria-hidden="true"
            />
            <div>
              <p className="leading-relaxed text-crema/90">
                Usamos almacenamiento local para guardar tu borrador de
                inscripción y mejorar tu experiencia conforme a la{" "}
                <Link
                  href="/privacidad"
                  className="font-bold text-dorado underline"
                >
                  Ley N.° 29733
                </Link>
                .
              </p>
              <button
                type="button"
                onClick={acceptCookies}
                className="mt-2.5 rounded-full bg-dorado px-4 py-1.5 text-xs font-extrabold text-tinta transition hover:bg-dorado-soft"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
