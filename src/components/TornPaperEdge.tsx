"use client";

import { motion } from "framer-motion";

interface TornPaperEdgeProps {
  fillClass?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Borde de papel rasgado SVG orgánico que se "despega" sutilmente al entrar en pantalla.
 */
export function TornPaperEdge({
  fillClass = "fill-crema dark:fill-guinda-deep",
  flip = false,
  className = "",
}: TornPaperEdgeProps) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: flip ? -4 : 4, opacity: 0.9 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`pointer-events-none w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className={`block h-7 w-full sm:h-10 ${fillClass}`}
      >
        <path d="M0,48 L0,22 L38,14 L76,26 L124,10 L172,24 L218,12 L265,28 L314,16 L360,8 L412,24 L468,14 L518,28 L572,11 L624,22 L680,15 L736,29 L792,10 L848,24 L902,13 L958,27 L1012,15 L1068,8 L1122,23 L1178,13 L1234,27 L1288,12 L1344,24 L1396,15 L1440,22 L1440,48 Z" />
      </svg>
    </motion.div>
  );
}
