"use client";
import { motion } from "framer-motion";

type Props = {
  onStart: () => void;
};

export default function StartScreen({ onStart }: Props) {

  return (
  <div className="min-h-[60vh] w-full max-w-xl md:max-w-2xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
  className="text-3xl sm:text-4xl md:text-5xl font-bold flex items-center gap-2"
      >
        <span className="text-blue-600">©</span> Fair Use Quiz
      </motion.h1>
  <p className="text-gray-700 text-sm">Test your knowledge of copyright fair use.</p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        <button
          onClick={onStart}
          className="rounded-lg bg-blue-600 text-white px-6 py-3 md:px-8 md:py-4 md:text-lg md:mt-5 font-semibold hover:bg-blue-700 transition-colors shadow-sm"
        >
          Start Quiz
        </button>
      </motion.div>
    </div>
  );
}
