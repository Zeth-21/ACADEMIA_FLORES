"use client";

import { useEffect, useState } from "react";
import { GraduationCap, X, Clock } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft(siteConfig.dates.alumniDiscountDeadlineISO));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(siteConfig.dates.alumniDiscountDeadlineISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      role="region"
      aria-label="Anuncio de inscripciones"
      className="relative z-50 bg-rojo-afiche text-crema border-b border-dorado/40"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-10 py-2 text-center text-xs font-bold sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <GraduationCap
            className="h-4 w-4 shrink-0 text-dorado"
            aria-hidden="true"
          />
          <span>
            <a
              href="#examen-becas"
              className="underline decoration-dorado underline-offset-2 hover:text-dorado"
            >
              Examen de Becas por Navidad (Sáb. 19 Dic · S/ 1.00)
            </a>{" "}
            · Verano 2027: Exalumnos{" "}
            <strong className="text-dorado">S/ 50 de descuento</strong> hasta el{" "}
            {siteConfig.dates.alumniDiscountDeadlineLabel}
          </span>
        </span>

        {timeLeft && !timeLeft.expired && (
          <a
            href="#inscripcion"
            className="inline-flex items-center gap-1.5 rounded-full bg-guinda-dark/90 px-3 py-0.5 font-mono text-xs font-extrabold tracking-tight text-dorado ring-1 ring-dorado/50 transition hover:bg-guinda-deep"
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {pad(timeLeft.days)}d : {pad(timeLeft.hours)}h :{" "}
              {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
            </span>
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Cerrar barra de anuncio"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-crema/80 transition hover:bg-guinda-dark/40 hover:text-crema"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
