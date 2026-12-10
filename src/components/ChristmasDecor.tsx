"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { withBasePath } from "@/config/siteConfig";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  crystal: boolean;
}

// 32 copos de nieve grandes, visibles y distribuidos en capas
const FLAKES: Flake[] = [
  { id: 1, left: 2, size: 24, duration: 13, delay: 0, opacity: 0.85, crystal: true },
  { id: 2, left: 6, size: 10, duration: 16, delay: 1.5, opacity: 0.7, crystal: false },
  { id: 3, left: 10, size: 28, duration: 15, delay: 3, opacity: 0.8, crystal: true },
  { id: 4, left: 14, size: 12, duration: 18, delay: 0.5, opacity: 0.65, crystal: false },
  { id: 5, left: 18, size: 22, duration: 14, delay: 4.5, opacity: 0.85, crystal: true },
  { id: 6, left: 22, size: 9, duration: 19, delay: 2, opacity: 0.65, crystal: false },
  { id: 7, left: 26, size: 30, duration: 16, delay: 5.5, opacity: 0.78, crystal: true },
  { id: 8, left: 30, size: 11, duration: 17, delay: 1, opacity: 0.7, crystal: false },
  { id: 9, left: 34, size: 20, duration: 13, delay: 6, opacity: 0.85, crystal: true },
  { id: 10, left: 38, size: 10, duration: 20, delay: 3.5, opacity: 0.65, crystal: false },
  { id: 11, left: 42, size: 26, duration: 15, delay: 0.8, opacity: 0.8, crystal: true },
  { id: 12, left: 46, size: 12, duration: 18, delay: 4, opacity: 0.7, crystal: false },
  { id: 13, left: 50, size: 32, duration: 14, delay: 2.2, opacity: 0.82, crystal: true },
  { id: 14, left: 54, size: 9, duration: 19, delay: 7, opacity: 0.65, crystal: false },
  { id: 15, left: 58, size: 22, duration: 16, delay: 1.2, opacity: 0.85, crystal: true },
  { id: 16, left: 62, size: 11, duration: 17, delay: 5, opacity: 0.7, crystal: false },
  { id: 17, left: 66, size: 28, duration: 14, delay: 3.2, opacity: 0.8, crystal: true },
  { id: 18, left: 70, size: 10, duration: 20, delay: 6.5, opacity: 0.65, crystal: false },
  { id: 19, left: 74, size: 24, duration: 15, delay: 0.4, opacity: 0.85, crystal: true },
  { id: 20, left: 78, size: 12, duration: 18, delay: 4.8, opacity: 0.7, crystal: false },
  { id: 21, left: 82, size: 30, duration: 13, delay: 2.6, opacity: 0.82, crystal: true },
  { id: 22, left: 86, size: 9, duration: 19, delay: 7.5, opacity: 0.65, crystal: false },
  { id: 23, left: 90, size: 22, duration: 15, delay: 1.8, opacity: 0.85, crystal: true },
  { id: 24, left: 94, size: 11, duration: 17, delay: 5.2, opacity: 0.7, crystal: false },
  { id: 25, left: 97, size: 26, duration: 14, delay: 3.8, opacity: 0.8, crystal: true },
  { id: 26, left: 12, size: 18, duration: 21, delay: 9, opacity: 0.7, crystal: true },
  { id: 27, left: 29, size: 20, duration: 19, delay: 8.2, opacity: 0.75, crystal: true },
  { id: 28, left: 48, size: 18, duration: 22, delay: 10, opacity: 0.7, crystal: true },
  { id: 29, left: 64, size: 24, duration: 18, delay: 8.8, opacity: 0.75, crystal: true },
  { id: 30, left: 84, size: 20, duration: 20, delay: 9.5, opacity: 0.75, crystal: true },
];

/**
 * Copos de nieve grandes y bien visibles cayendo en varias capas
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
            className="snowflake-dot absolute -top-10 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.85)]"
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
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
          </svg>
        ) : (
          <span
            key={f.id}
            className="snowflake-dot absolute -top-6 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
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
 * Papá Noel caminando por la parte inferior de la pantalla e interactuando al hacer clic.
 */
export function WalkingSanta() {
  const [message, setMessage] = useState<string | null>(null);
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

  const messages = [
    "¡Jo, jo, jo! ¡Este Verano 2027 ingresas sí o sí!",
    "¡Aprovecha el Examen de Becas del sábado 19 a S/ 1.00!",
    "¡Felices Fiestas, futuro cachimbo Flores!",
  ];

  const handleClick = () => {
    const next = messages[Math.floor(Math.random() * messages.length)];
    setMessage(next);
    confetti({
      particleCount: 35,
      spread: 55,
      origin: { y: 0.9 },
      colors: ["#FCC803", "#EF4444", "#22C55E", "#FFFFFF"],
    });
    setTimeout(() => setMessage(null), 3600);
  };

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-30 overflow-hidden h-36">
      <div className="santa-stroll-track pointer-events-auto inline-flex items-end">
        <button
          type="button"
          onClick={handleClick}
          aria-label="Saludar a Papá Noel"
          className="group relative flex flex-col items-center focus:outline-none"
        >
          <AnimatePresence>
            {message && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-1 whitespace-nowrap rounded-full border-2 border-dorado bg-guinda-deep/95 px-3 py-1 text-[11px] font-extrabold text-dorado shadow-lg"
              >
                {message}
              </motion.span>
            )}
          </AnimatePresence>
          <img
            src={withBasePath("/img/navidad-papanoel.webp")}
            alt="Papá Noel completo caminando en Academia Flores"
            className="santa-stroll-bob h-24 w-auto drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-110 sm:h-28"
          />
        </button>
      </div>
    </div>
  );
}

/**
 * El Grinch interactivo que se asoma desde un costado con mensajes divertidos.
 */
export function PeekingGrinch({
  side = "right",
  caption = "¡Que el Grinch no se robe tu vacante!",
  clickCaption = "¡Grrr! ¡Apúrate antes que se acaben los cupos!",
  className = "",
}: {
  side?: "left" | "right";
  caption?: string;
  clickCaption?: string;
  className?: string;
}) {
  const [clicked, setClicked] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => {
        setClicked(true);
        setTimeout(() => setClicked(false), 3000);
      }}
      whileHover={{ scale: 1.07, rotate: side === "right" ? -4 : 4 }}
      whileTap={{ scale: 0.95 }}
      className={`group flex flex-col items-center text-center focus:outline-none ${className}`}
      aria-label="Interactuar con el Grinch navideño"
    >
      <span className="mb-1.5 max-w-[200px] rounded-2xl border-2 border-dorado bg-rojo-afiche px-3 py-1 text-[11px] font-extrabold leading-tight text-crema shadow-md transition group-hover:bg-guinda">
        {clicked ? clickCaption : caption}
      </span>
      <img
        src={withBasePath("/img/navidad-grinch.webp")}
        alt="El Grinch navideño"
        loading="lazy"
        className="h-28 w-auto drop-shadow-[0_10px_16px_rgba(0,0,0,0.35)] sm:h-36"
      />
    </motion.button>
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
      <path
        d="M10 40 C12 16, 30 4, 49 12 C56 15, 58 23, 55 28 C51 22, 43 22, 39 27 C42 32, 46 37, 48 40 Z"
        fill="#C8102E"
        stroke="#8E0D14"
        strokeWidth="1.5"
      />
      <path
        d="M18 33 C20 18, 32 10, 44 13"
        fill="none"
        stroke="#FF6B6B"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
      />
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
          fillOpacity="0.94"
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
      <circle cx="14" cy="14" r="2" opacity="0.7" />
      <circle cx="106" cy="12" r="2.5" opacity="0.8" />
      <circle cx="96" cy="24" r="1.5" opacity="0.6" />
      <path d="M72 22 c2-5 5-9 9-11 c1 2 0 5-2 7 c3-2 6-3 8-2 c-1 2-4 4-7 5 c2 1 5 3 6 5 c-3 1-6 0-9-2 c-1 3-2 6-1 9 c4 2 9 3 13 6 c1 1 0 3-2 3 c-5-1-10-3-14-4 c-2 5-3 10-2 15 c0 2-3 2-4 0 c-1-5-1-10 0-14 c-6 1-14 1-20-1 c-4 5-9 10-14 13 c-2 1-4-1-2-3 c5-4 9-8 11-12 c-4-2-7-4-9-7 c-2-2 0-5 3-4 c4 2 9 3 15 3 c7 0 13-2 18-6 c-2-3-1-7 1-10 c-2-2-4-5-3-8 c2 1 4 3 5 6 Z" />
      <circle cx="88" cy="24" r="2.4" fill="#FF3B3B" />
    </svg>
  );
}

/**
 * Luces navideñas estilo focos colgantes (inspiradas en luces_navideñas.jpg)
 * con cable negro curvado, casquillos oscuros y parpadeo constante encendido/apagado.
 */
export function ChristmasLightsGarland({
  className = "",
}: {
  className?: string;
}) {
  const bulbs = [
    { x: 55, y: 24, rot: 14, color: "#FACC15" },
    { x: 145, y: 36, rot: 8, color: "#22C55E" },
    { x: 240, y: 40, rot: -4, color: "#EF4444" },
    { x: 335, y: 33, rot: -12, color: "#F97316" },
    { x: 430, y: 22, rot: 12, color: "#FACC15" },
    { x: 525, y: 35, rot: 6, color: "#EF4444" },
    { x: 620, y: 40, rot: -4, color: "#22C55E" },
    { x: 715, y: 34, rot: -10, color: "#F97316" },
    { x: 810, y: 22, rot: 12, color: "#FACC15" },
    { x: 905, y: 36, rot: 6, color: "#22C55E" },
    { x: 1000, y: 40, rot: -4, color: "#EF4444" },
    { x: 1095, y: 33, rot: -10, color: "#F97316" },
    { x: 1190, y: 23, rot: 12, color: "#FACC15" },
    { x: 1285, y: 36, rot: 6, color: "#EF4444" },
    { x: 1380, y: 32, rot: -12, color: "#22C55E" },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-14"
      >
        {/* Cable negro ondulado */}
        <path
          d="M0,10 Q190,56 380,16 T760,18 T1140,16 T1440,14"
          fill="none"
          stroke="#1C0A10"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {bulbs.map((b, i) => (
          <g
            key={b.x}
            transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}
            style={{ color: b.color }}
            className={i % 2 === 0 ? "christmas-bulb-a" : "christmas-bulb-b"}
          >
            {/* Halo luminoso */}
            <ellipse cx="0" cy="18" rx="15" ry="18" fill={b.color} opacity="0.32" />
            {/* Casquillo */}
            <rect x="-4.5" y="0" width="9" height="8" rx="2" fill="#2A1A1F" />
            {/* Foco en forma de gota */}
            <path
              d="M-5.5,8 C-7,15 -4.5,24 0,27 C4.5,24 7,15 5.5,8 Z"
              fill={b.color}
            />
            {/* Brillo de cristal */}
            <path
              d="M-2.2,11 C-3,15 -2,19 -0.8,21"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
