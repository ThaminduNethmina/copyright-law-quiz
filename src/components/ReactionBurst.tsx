"use client";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Props = {
  kind: "success" | "error";
  icons?: string[];
  color?: string;
  count?: number;
  mode?: "radial" | "confetti"; // animation style
  durationMs?: number; // total duration per particle
  once?: boolean; // auto-hide after animation
  trails?: boolean; // draw ghost trails
  trailSegments?: number; // number of ghost clones
};

// Lightweight burst of themed particles using emojis/SVG-like characters
export default function ReactionBurst({
  kind,
  icons: iconsOverride,
  color: colorOverride,
  count: countOverride,
  mode = "radial",
  durationMs = 1000,
  once = true,
  trails = false,
  trailSegments = 2,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [alive, setAlive] = useState(true);
  useEffect(() => {
    setMounted(true);
  }, []);

  const count = countOverride ?? 18;
  const baseIcons = useMemo(() => iconsOverride ?? (kind === "success" ? ["©", "✅", "✨", "⚖️"] : ["©", "⛔", "❌", "⚠️"]), [iconsOverride, kind]);
  const fallbackColor = colorOverride ?? (kind === "success" ? "#16a34a" : "#dc2626"); // green-600 / red-600

  // Precompute particle configs once per mount so re-renders don't change animation
  type Particle = {
    x: number | number[];
    y: number | number[];
    times?: number[];
    rotate: number | number[];
    delay: number;
    duration: number;
    icon: string;
    fontSize: number;
    color: string;
  };

  const particles: Particle[] = useMemo(() => {
    const t = durationMs / 1000;
    const arr = Array.from({ length: count }).map((_, i) => {
      const icon = baseIcons[i % baseIcons.length];
  const delay = 0.01 * i;
      const rotate = (Math.random() - 0.5) * 160;
      const fontSize = 18 + Math.random() * 12;
      // Optional per-particle color variance for confetti feel
      const palette = [fallbackColor, "#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#a855f7"]; // sky, green, amber, red, violet
      const color = palette[i % palette.length];

      if (mode === "confetti") {
        // Launch upward in a spread, then fall under gravity
        const spreadDeg = 80;
        const spread = (spreadDeg * Math.PI) / 180;
        const upward = -Math.PI / 2; // up
        const confAngle = upward + (Math.random() - 0.5) * spread;
        const speed = 320 + Math.random() * 240; // px/s
        const g = 900; // px/s^2
        const vx = Math.cos(confAngle) * speed;
        const vy = Math.sin(confAngle) * speed; // negative (up)
        const x1 = vx * t * 0.35;
        const y1 = vy * t * 0.35; // peak
        const x2 = vx * t; // drift
        const y2 = vy * t * 0.6 + 0.5 * g * t * t; // fall
        return { x: [0, x1, x2], y: [0, y1, y2], times: [0, 0.35, 1], rotate: [0, rotate / 2, rotate], delay, duration: t, icon, fontSize, color };
      } else {
        // Pure radial: expand out with slight jitter, no sudden drop
        const baseAngle = (i / count) * Math.PI * 2;
        const jitter = (Math.random() - 0.5) * (Math.PI / 18);
        const angle = baseAngle + jitter;
        const radius = 90 + Math.random() * 70;
        const x1 = Math.cos(angle) * radius;
        const y1 = Math.sin(angle) * radius;
        return { x: [0, x1], y: [0, y1], rotate: [0, rotate / 2], delay, duration: t * 0.75, icon, fontSize, color };
      }
    });
    return arr;
  }, [count, baseIcons, fallbackColor, mode, durationMs]);

  // Auto-hide after animation if once is true
  useEffect(() => {
    if (!once) return;
    const maxT = particles.reduce((m, p) => Math.max(m, (p.duration ?? durationMs / 1000) + (p.delay ?? 0)), 0);
    const timer = setTimeout(() => setAlive(false), (maxT + 0.2) * 1000);
    return () => clearTimeout(timer);
  }, [once, particles, durationMs]);

  if (!mounted) return null;
  if (!alive) return null;

  return (
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {particles.map((p, i) => (
        <motion.span
          key={`p-${i}`}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.7, rotate: 0 }}
      animate={{ opacity: [0, 1, 0], x: p.x as number[] | number, y: p.y as number[] | number, scale: [0.7, 1, 0.85], rotate: p.rotate }}
    transition={{ duration: p.duration, delay: p.delay, ease: mode === "confetti" ? "easeInOut" : "easeOut", times: p.times }}
      style={{ color: p.color, position: "absolute", fontSize: p.fontSize, willChange: "transform, opacity" }}
        >
          {p.icon}
        </motion.span>
      ))}
      {trails && particles.map((p, i) => (
        Array.from({ length: trailSegments }).map((_, t) => (
          <motion.span
            key={`p-${i}-ghost-${t}`}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.6, rotate: 0 }}
            animate={{
              opacity: [0, 0.4 / (t + 1), 0],
              x: Array.isArray(p.x) ? p.x.map((v) => (v as number) * (0.75 - t * 0.12)) : (p.x as number) * (0.75 - t * 0.12),
              y: Array.isArray(p.y) ? p.y.map((v) => (v as number) * (0.75 - t * 0.12) + 10 * (t + 1)) : (p.y as number) * (0.75 - t * 0.12) + 10 * (t + 1),
              scale: [0.6, 0.9, 0.8],
              rotate: p.rotate,
            }}
            transition={{ duration: (p.duration ?? 1) + 0.15, delay: (p.delay ?? 0) + 0.03 * (t + 1), ease: "linear", times: p.times }}
            style={{ color: p.color, position: "absolute", fontSize: Math.max(12, p.fontSize - 3 * (t + 1)), willChange: "transform, opacity" }}
          >
            {p.icon}
          </motion.span>
        ))
      ))}
    </div>
  );
}
