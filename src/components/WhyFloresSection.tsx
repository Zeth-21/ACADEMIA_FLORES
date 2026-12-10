"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Laptop,
  MessageSquareHeart,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { TornPaperEdge } from "./TornPaperEdge";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "clipboard-check": ClipboardCheck,
  laptop: Laptop,
  "message-square-heart": MessageSquareHeart,
  users: Users,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
};

export function WhyFloresSection() {
  return (
    <section
      id="beneficios"
      className="relative bg-guinda text-crema overflow-hidden"
    >
      <TornPaperEdge
        flip
        fillClass="fill-crema dark:fill-guinda-deep"
        className="-mt-px"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.benefits.map((benefit, index) => {
            const Icon = ICON_MAP[benefit.icon] || ShieldCheck;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group rounded-2xl border-2 border-dorado/25 bg-guinda-dark/80 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-dorado hover:shadow-brutal-gold-sm"
              >
                <motion.div
                  whileHover={{ rotate: -6, scale: 1.08 }}
                  className="mb-4 inline-flex h-13 w-13 items-center justify-center rounded-xl bg-dorado p-3 text-tinta shadow-md"
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </motion.div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-crema">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-crema/85 sm:text-[15px]">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <TornPaperEdge
        fillClass="fill-crema dark:fill-guinda-deep"
        className="-mb-px"
      />
    </section>
  );
}
