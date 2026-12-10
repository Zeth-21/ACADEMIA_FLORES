"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-guinda px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-dorado">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Resolvemos tus dudas
          </span>
          <h2
            className="mt-3 font-display font-bold uppercase tracking-tight text-guinda dark:text-crema"
            style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}
          >
            Preguntas Frecuentes
          </h2>
        </div>

        <div className="mt-10 space-y-3.5">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border-2 border-guinda/15 bg-crema-papel shadow-sm transition-colors dark:border-dorado/25 dark:bg-guinda-dark"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-tinta transition hover:bg-guinda/5 dark:text-crema dark:hover:bg-guinda/30 sm:px-6 sm:py-5"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-guinda transition-transform duration-200 dark:text-dorado ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-guinda/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-tinta-secundaria dark:border-dorado/15 dark:text-crema/85 sm:px-6 sm:text-[15px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
