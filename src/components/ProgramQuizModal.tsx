"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, RotateCcw, Sparkles, X } from "lucide-react";
import { ProgramId, siteConfig } from "@/config/siteConfig";

interface ProgramQuizModalProps {
  open: boolean;
  onClose: () => void;
  onRecommend: (programId: ProgramId) => void;
}

const QUESTIONS = [
  {
    q: "1. ¿Cuál es tu principal objetivo este verano 2027?",
    options: [
      { label: "Ingresar a la UNSCH u otra universidad", target: "preuniversitario" as ProgramId },
      { label: "Reforzar y adelantar cursos de secundaria", target: "escolar" as ProgramId },
      { label: "Postular al Colegio de Alto Rendimiento (COAR)", target: "coar" as ProgramId },
    ],
  },
  {
    q: "2. ¿Qué grado estás cursando o culminaste?",
    options: [
      { label: "5.° de secundaria o ya egresé del colegio", target: "preuniversitario" as ProgramId },
      { label: "3.°, 4.° o 5.° de secundaria (refuerzo escolar)", target: "escolar" as ProgramId },
      { label: "2.° de secundaria con alto rendimiento", target: "coar" as ProgramId },
    ],
  },
  {
    q: "3. ¿Qué tipo de evaluaciones necesitas practicar más?",
    options: [
      { label: "Simulacros semanales tipo examen de admisión UNSCH", target: "preuniversitario" as ProgramId },
      { label: "Prácticas de Matemática, Ciencias y Comunicación escolar", target: "escolar" as ProgramId },
      { label: "Razonamiento lógico y competencias del proceso COAR", target: "coar" as ProgramId },
    ],
  },
];

export function ProgramQuizModal({
  open,
  onClose,
  onRecommend,
}: ProgramQuizModalProps) {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<ProgramId, number>>({
    preuniversitario: 0,
    escolar: 0,
    coar: 0,
  });
  const [result, setResult] = useState<ProgramId | null>(null);

  const handleAnswer = (target: ProgramId) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const winner = (Object.entries(nextScores) as [ProgramId, number][]).sort(
        (a, b) => b[1] - a[1]
      )[0][0];
      setResult(winner);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setScores({ preuniversitario: 0, escolar: 0, coar: 0 });
    setResult(null);
  };

  const recommendedProgram = result
    ? siteConfig.programs.find((p) => p.id === result)
    : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border-4 border-dorado bg-crema text-tinta shadow-2xl dark:bg-guinda-dark dark:text-crema"
          >
            <div className="flex items-center justify-between bg-guinda px-6 py-4 text-crema">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-dorado" />
                <h3
                  id="quiz-title"
                  className="font-display text-lg font-bold uppercase tracking-wide"
                >
                  ¿Qué programa es para mí?
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar mini-test"
                className="rounded-full p-1.5 text-crema/80 hover:bg-guinda-light hover:text-crema"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {!recommendedProgram ? (
                <div>
                  <div className="mb-4 flex gap-1.5">
                    {QUESTIONS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 flex-1 rounded-full ${
                          i <= step ? "bg-guinda dark:bg-dorado" : "bg-guinda/15"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-display text-xl font-bold text-guinda dark:text-crema">
                    {QUESTIONS[step].q}
                  </p>
                  <div className="mt-5 space-y-3">
                    {QUESTIONS[step].options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleAnswer(opt.target)}
                        className="flex w-full items-center justify-between rounded-xl border-2 border-guinda/20 bg-white px-4 py-3.5 text-left text-sm font-bold text-tinta transition hover:border-guinda hover:bg-dorado/20 dark:border-dorado/25 dark:bg-guinda-deep dark:text-crema dark:hover:border-dorado"
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-guinda dark:text-dorado" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-dorado px-3.5 py-1 text-xs font-extrabold uppercase text-tinta">
                    <Sparkles className="h-3.5 w-3.5" />
                    Te recomendamos
                  </span>
                  <h4 className="mt-3 font-display text-3xl font-bold uppercase text-guinda dark:text-dorado">
                    {recommendedProgram.name}
                  </h4>
                  <p className="mt-2 text-sm text-tinta-secundaria dark:text-crema/85">
                    {recommendedProgram.description}
                  </p>
                  <p className="mt-3 font-display text-xl font-bold text-rojo-afiche dark:text-dorado">
                    {recommendedProgram.duration} · {recommendedProgram.priceLabel}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onRecommend(recommendedProgram.id);
                        onClose();
                        resetQuiz();
                      }}
                      className="btn-gold w-full"
                    >
                      Preseleccionar e inscribirme
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-tinta-secundaria hover:text-guinda dark:text-crema/75"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Volver a responder
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
