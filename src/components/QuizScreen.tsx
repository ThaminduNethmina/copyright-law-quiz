"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import type { Question } from "@/data/questions";
import ReactionBurst from "@/components/ReactionBurst";

export type Answer = {
  questionId: number;
  selected: "Fair use" | "Not fair use";
  correct: boolean;
};

type Props = {
  questions: Question[];
  onFinish: (answers: Answer[]) => void;
};

export default function QuizScreen({ questions, onFinish }: Props) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const current = questions[idx];

  const progress = `${idx + 1} / ${questions.length}`;

  const handleSelect = (choice: "Fair use" | "Not fair use") => {
    if (!current) return;
    const correct = current.correct === choice;
    const ans: Answer = { questionId: current.id, selected: choice, correct };
    setAnswers((prev) => [...prev, ans]);
    setShowFeedback(true);
  };

  const next = () => {
    setShowFeedback(false);
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
    } else {
      onFinish(answers);
    }
  };

  const scoreSoFar = useMemo(() => answers.filter((a) => a.correct).length, [
    answers,
  ]);

  return (
    <div className="w-full max-w-2xl md:max-w-3xl mx-auto">
      <div className="flex items-center justify-end mb-4">
        <p className="text-sm text-gray-700">Score: {scoreSoFar}</p>
      </div>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={current?.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="relative overflow-hidden rounded-2xl border border-gray-300 p-6 md:p-8 bg-white shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
              <span className="text-blue-600">©</span> Question {progress}
            </h2>
            <span className="text-xs text-gray-500 hidden sm:inline">Fair Use or Not?</span>
          </div>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-5 md:mb-6">
            {current.text}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {(["Fair use", "Not fair use"] as Array<"Fair use" | "Not fair use">).map((opt) => (
              <button
                key={opt}
                onClick={() => !showFeedback && handleSelect(opt)}
        className="rounded-xl px-6 py-4 md:px-7 md:py-5 text-base sm:text-lg md:text-xl font-semibold border border-gray-300 bg-blue-600/10 hover:bg-blue-600/20 transition-colors text-blue-900 flex items-center gap-3 shadow-md"
                disabled={showFeedback}
              >
                {opt === "Fair use" ? "⚖️" : "🚫"} {opt}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="relative mt-5 md:mt-6 rounded-lg p-4 md:p-5 border border-gray-300 bg-white shadow-sm overflow-hidden"
              >
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <ReactionBurst kind={answers[answers.length - 1]?.correct ? "success" : "error"} />
                </div>
                <div className="relative z-20">
                  <p className="font-semibold mb-1 md:mb-2">
                    {answers[answers.length - 1]?.correct ? "Correct!" : "Not quite"}
                  </p>
                  <p className="text-sm md:text-base text-neutral-500">{current.explanation}</p>
                  <div className="mt-4 text-right">
                    <button
                      onClick={next}
                      className="rounded-lg bg-blue-600 text-white px-4 py-2 md:px-5 md:py-2.5 md:text-base font-semibold hover:bg-blue-700"
                    >
                      {idx + 1 < questions.length ? "Next" : "Finish"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
