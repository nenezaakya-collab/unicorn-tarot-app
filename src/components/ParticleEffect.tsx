"use client";

import { useEffect, useState } from "react";

interface SparkleData {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: string;
  delay: string;
  char: string;
}

export default function ParticleEffect({ count = 12 }: { count?: number }) {
  const [sparkles, setSparkles] = useState<SparkleData[]>([]);

  useEffect(() => {
    const chars = [".", "+", "*"];
    setSparkles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 10 + 6,
        duration: `${Math.random() * 4 + 3}s`,
        delay: `${Math.random() * 5}s`,
        char: chars[Math.floor(Math.random() * chars.length)],
      }))
    );
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden>
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle absolute text-purple-300/60 will-change-transform"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.size,
            "--duration": s.duration,
            "--delay": s.delay,
          } as React.CSSProperties}
        >
          {s.char}
        </span>
      ))}

      {/* Soft gradient orbs — use blur-2xl instead of blur-3xl for performance */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-pink-200/20 blur-2xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-200/20 blur-2xl" />
    </div>
  );
}
