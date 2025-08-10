"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";
import type { Answer } from "./QuizScreen";
import { feedbackMessage } from "@/data/questions";
import ReactionBurst from "@/components/ReactionBurst";

type Props = {
    answers: Answer[];
    onReplay: () => void;
    onHome?: () => void;
};
export default function ResultScreen({ answers, onReplay, onHome }: Props) {
    const score = useMemo(() => answers.filter((a) => a.correct).length, [answers]);
    const total = answers.length;

    // Score tiers for different celebrations
    const tier = score === total ? "perfect" : score >= Math.ceil(total * 0.7) ? "great" : score >= Math.ceil(total * 0.4) ? "good" : "try";

    const burstConfig = useMemo(() => {
        switch (tier) {
            case "perfect":
                return { kind: "success" as const, color: "#0ea5e9", icons: ["✨", "🏆", "🎉", "⚖️"], count: 34 };
            case "great":
                return { kind: "success" as const, color: "#16a34a", icons: ["✨", "✅", "🎊", "©"], count: 28 };
            case "good":
                return { kind: "success" as const, color: "#f59e0b", icons: ["✨", "👍", "📚", "©"], count: 22 };
            default:
                return { kind: "error" as const, color: "#ef4444", icons: ["📖", "📝", "💡", "©"], count: 18 };
        }
    }, [tier]);

    return (
        <div className="relative w-full max-w-2xl md:max-w-3xl mx-auto text-center">
            {/* Full-screen celebratory overlay */}
        <div className="pointer-events-none fixed inset-0 z-10">
                <div className="absolute inset-0">
            <ReactionBurst kind={burstConfig.kind} color={burstConfig.color} icons={burstConfig.icons} count={burstConfig.count} mode="confetti" durationMs={3000} once trails trailSegments={1} />
                </div>
            </div>

            {/* Emphasized feedback banner */}
            <div className="mx-auto mb-6 md:mb-8">
                <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm md:text-base font-semibold shadow-sm ${tier === "perfect" ? "bg-gradient-to-r from-sky-500 to-fuchsia-500 text-white" : tier === "great" ? "bg-green-600 text-white" : tier === "good" ? "bg-amber-500 text-white" : "bg-rose-500 text-white"}`}>
                    {tier === "perfect" ? "🏆" : tier === "great" ? "🎉" : tier === "good" ? "✨" : "💡"}
                    <span>{feedbackMessage(score)}</span>
                </div>
            </div>
            <motion.h2 className="text-3xl md:text-4xl font-bold mb-2">
                Your Results
            </motion.h2>
            <p className="text-neutral-600 mb-6 md:mb-7">Thanks for taking the Fair Use quiz.</p>

            <div className="grid grid-cols-1 mx-auto justify-center mb-8 md:w-1/2">
                <div className="rounded-xl border border-gray-300 p-6 bg-white shadow-md">
                    <p className="text-4xl md:text-5xl font-extrabold md:mb-1">{score}</p>
                    <p className="text-lg md:text-xl text-neutral-500">/ {total}</p>
                    <p className="mt-3 mb-6 md:mb-7 text-neutral-700 md:text-lg">{tier === "perfect" ? "Flawless! You nailed every question." : tier === "great" ? "Awesome job! You’ve got a strong grasp of fair use." : tier === "good" ? "Nice work! Keep sharpening your knowledge." : "Good try! Review the explanations and give it another go."}</p>
                </div>
                {/* Leaderboard removed */}
            </div>

            <div className="flex items-center justify-center gap-3">
                {onHome && (
                    <button
                        onClick={() => {
                            onHome();
                        }}
                        className="rounded-lg border border-black/10 px-6 py-3 font-semibold hover:bg-gray-100"
                        aria-label="Home"
                    >
                        ⌂ Home
                    </button>
                )}
                <button
                    onClick={() => {
                        onReplay();
                    }}
                    className="rounded-lg bg-blue-600 text-white px-6 py-3 md:px-5 md:py-2.5 font-semibold hover:bg-blue-700"
                >
                    Try Again
                </button>
            </div>

        </div>
    );
}
