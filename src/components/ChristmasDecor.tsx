"use client";

import { useEffect, useState } from "react";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const FLAKES: Flake[] = [
  { id: 1, left: 4, size: 6, duration: 14, delay: 0, opacity: 0.45 },
  { id: 2, left: 12, size: 4, duration: 18, delay: 2, opacity: 0.35 },
  { id: 3, left: 21, size: 7, duration: 15, delay: 4, opacity: 0.4 },
  { id: 4, left: 31, size: 5, duration: 20, delay: 1, opacity: 0.3 },
  { id: 5, left: 42, size: 6, duration: 16, delay: 5, opacity: 0.45 },
  { id: 6, left: 53, size: 4, duration: 19, delay: 3, opacity: 0.35 },
  { id: 7, left: 64, size: 7, duration: 14, delay: 6, opacity: 0.4 },
  { id: 8, left: 74, size: 5, duration: 17, delay: 2, opacity: 0.35 },
  { id: 9, left: 84, size: 6, duration: 15, delay: 7, opacity: 0.45 },
  { id: 10, left: 93, size: 5, duration: 18, delay: 4, opacity: 0.35 },
  { id: 11, left: 27, size: 4, duration: 21, delay: 8, opacity: 0.3 },
  { id: 12, left: 68, size: 5, duration: 16, delay: 9, opacity: 0.35 },
];

/**
 * Copos de nieve muy sutiles en toda la landing page (desactivados con prefers-reduced-motion).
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
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake-dot absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(252,200,3,0.65)]"
          style={{
            left: `${f.left}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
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
          <g key={b.x} className={i % 2 === 0 ? "christmas-bulb-a" : "christmas-bulb-b"}>
            <circle cx={b.x} cy={b.y} r="11" fill={b.color} opacity="0.22" />
            <circle cx={b.x} cy={b.y} r="5.5" fill={b.color} />
          </g>
        ))}
      </svg>
    </div>
  );
}
