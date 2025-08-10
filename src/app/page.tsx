"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import StartScreen from "@/components/StartScreen";
import QuizScreen, { type Answer } from "@/components/QuizScreen";
import ResultScreen from "@/components/ResultScreen";
import { QUESTIONS } from "@/data/questions";

export default function Home() {
  const [stage, setStage] = useState<"start" | "quiz" | "result">("start");
  const [answers, setAnswers] = useState<Answer[]>([]);

  const start = () => {
    setStage("quiz");
  };

  const finish = (a: Answer[]) => {
    setAnswers(a);
    setStage("result");
  };

  const replay = () => {
    setAnswers([]);
    setStage("quiz");
  };

  const content = useMemo(() => {
    if (stage === "start") return <StartScreen onStart={start} />;
    if (stage === "quiz") return <QuizScreen questions={QUESTIONS} onFinish={finish} />;
    return <ResultScreen answers={answers} onReplay={replay} onHome={() => setStage("start")} />;
  }, [stage, answers]);

  return (
    <div className="min-h-screen w-full p-6 sm:p-10 app-bg transition-colors duration-300">
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
