"use client";

import { useEffect, useState } from "react";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  crystal: boolean;
}

const FLAKES: Flake[] = [
  { id: 1, left: 3, size: 14, duration: 15, delay: 0, opacity: 0.65, crystal: true },
  { id: 2, left: 9, size: 6, duration: 18, delay: 2, opacity: 0.45, crystal: false },
  { id: 3, left: 16, size: 12, duration: 16, delay: 4, opacity: 0.55, crystal: true },
  { id: 4, left: 24, size: 5, duration: 20, delay: 1, opacity: 0.4, crystal: false },
  { id: 5, left: 32, size: 16, duration: 17, delay: 5, opacity: 0.6, crystal: true },
  { id: 6, left: 40, size: 6, duration: 19, delay: 3, opacity: 0.45, crystal: false },
  { id: 7, left: 49, size: 13, duration: 15, delay: 6, opacity: 0.55, crystal: true },
  { id: 8, left: 57, size: 5, duration: 21, delay: 2, opacity: 0.4, crystal: false },
  { id: 9, left: 65, size: 15, duration: 16, delay: 7, opacity: 0.6, crystal: true },
  { id: 10, left: 73, size: 6, duration: 18, delay: 4, opacity: 0.45, crystal: false },
  { id: 11, left: 81, size: 14, duration: 14, delay: 1, opacity: 0.6, crystal: true },
  { id: 12, left: 89, size: 7, duration: 19, delay: 5, opacity: 0.45, crystal: false },
  { id: 13, left: 95, size: 12, duration: 17, delay: 3, opacity: 0.55, crystal: true },
  { id: 14, left: 28, size: 10, duration: 22, delay: 9, opacity: 0.5, crystal: true },
  { id: 15, left: 69, size: 11, duration: 20, delay: 8, opacity: 0.5, crystal: true },
];

/**
 * Copos de nieve cristalinos y partículas suaves cayendo en la landing
 * (desactivados automáticamente con prefers-reduced-motion).
 */
export function SnowfallOverlay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReduced) {
      setEnabled(true);
    }
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((f) =>
        f.crystal ? (
          <svg
            key={f.id}
            viewBox="0 0 24 24"
            className="snowflake-dot absolute -top-6 text-white drop-shadow-[0_0_4px_rgba(252,200,3,0.6)]"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            <path d="M10 4l2 2 2-2M10 20l2-2 2 2M4 10l2 2-2 2M20 10l-2 2 2 2" />
          </svg>
        ) : (
          <span
            key={f.id}
            className="snowflake-dot absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
            }}
          />
        )
      )}
    </div>
  );
}

/**
 * Gorrito de Navidad vectorial para colocar en botones, logos y títulos.
 */
export function SantaHat({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-md ${className}`}
    >
      {/* Cuerpo rojo del gorro */}
      <path
        d="M10 40 C12 16, 30 4, 49 12 C56 15, 58 23, 55 28 C51 22, 43 22, 39 27 C42 32, 46 37, 48 40 Z"
        fill="#C8102E"
        stroke="#8E0D14"
        strokeWidth="1.5"
      />
      {/* Brillo sutil */}
      <path
        d="M18 33 C20 18, 32 10, 44 13"
        fill="none"
        stroke="#FF6B6B"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Borde peludo blanco */}
      <rect
        x="6"
        y="36"
        width="44"
        height="11"
        rx="5.5"
        fill="#FFFFFF"
        stroke="#E8DAC3"
        strokeWidth="1.5"
      />
      {/* Pompón blanco */}
      <circle
        cx="55"
        cy="29"
        r="6.5"
        fill="#FFFFFF"
        stroke="#E8DAC3"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Borde de nieve acumulada para la parte superior de tarjetas o bandas.
 */
export function SnowCapEdge({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 600 26"
        preserveAspectRatio="none"
        className="block h-4 w-full sm:h-5"
      >
        <path
          d="M0,0 L600,0 L600,10 C565,24 530,6 490,14 C450,22 415,5 370,16 C325,26 285,8 240,15 C195,22 155,6 115,16 C75,26 35,8 0,14 Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
      </svg>
    </div>
  );
}

/**
 * Silueta navideña de reno dorado y estrellas.
 */
export function ReindeerAccent({ className = "h-12 w-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 64"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      fill="currentColor"
    >
      {/* Estrellitas */}
      <circle cx="14" cy="14" r="2" opacity="0.7" />
      <circle cx="106" cy="12" r="2.5" opacity="0.8" />
      <circle cx="96" cy="24" r="1.5" opacity="0.6" />
      {/* Reno saltando */}
      <path d="M72 22 c2-5 5-9 9-11 c1 2 0 5-2 7 c3-2 6-3 8-2 c-1 2-4 4-7 5 c2 1 5 3 6 5 c-3 1-6 0-9-2 c-1 3-2 6-1 9 c4 2 9 3 13 6 c1 1 0 3-2 3 c-5-1-10-3-14-4 c-2 5-3 10-2 15 c0 2-3 2-4 0 c-1-5-1-10 0-14 c-6 1-14 1-20-1 c-4 5-9 10-14 13 c-2 1-4-1-2-3 c5-4 9-8 11-12 c-4-2-7-4-9-7 c-2-2 0-5 3-4 c4 2 9 3 15 3 c7 0 13-2 18-6 c-2-3-1-7 1-10 c-2-2-4-5-3-8 c2 1 4 3 5 6 Z" />
      {/* Nariz roja brillante */}
      <circle cx="88" cy="24" r="2.4" fill="#FF3B3B" />
    </svg>
  );
}

/**
 * Guirnalda navideña SVG con luces cálidas doradas y rojas para secciones festivas.
 */
export function ChristmasLightsGarland({
  className = "",
}: {
  className?: string;
}) {
  const bulbs = [
    { x: 60, y: 26, color: "#FCC803" },
    { x: 160, y: 34, color: "#FF4D4D" },
    { x: 260, y: 24, color: "#FFE57F" },
    { x: 360, y: 36, color: "#22C55E" },
    { x: 460, y: 26, color: "#FCC803" },
    { x: 560, y: 35, color: "#FF4D4D" },
    { x: 660, y: 24, color: "#FFE57F" },
    { x: 760, y: 36, color: "#22C55E" },
    { x: 860, y: 25, color: "#FCC803" },
    { x: 960, y: 35, color: "#FF4D4D" },
    { x: 1060, y: 24, color: "#FFE57F" },
    { x: 1160, y: 35, color: "#22C55E" },
    { x: 1260, y: 25, color: "#FCC803" },
    { x: 1360, y: 34, color: "#FF4D4D" },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        className="h-9 w-full sm:h-11"
      >
        <path
          d="M0,12 Q180,44 360,18 T720,20 T1080,18 T1440,14"
          fill="none"
          stroke="rgba(255,250,240,0.35)"
          strokeWidth="2.5"
        />
        {bulbs.map((b, i) => (
          <g
            key={b.x}
            className={i % 2 === 0 ? "christmas-bulb-a" : "christmas-bulb-b"}
          >
            <circle cx={b.x} cy={b.y} r="11" fill={b.color} opacity="0.24" />
            <circle cx={b.x} cy={b.y} r="5.5" fill={b.color} />
          </g>
        ))}
      </svg>
    </div>
  );
}
