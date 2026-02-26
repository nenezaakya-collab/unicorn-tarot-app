"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { type TarotCard } from "@/data/cards";
import { useLocale } from "@/lib/i18n";

interface CardRevealProps {
  card: TarotCard;
  onComplete: () => void;
}

export default function CardReveal({ card, onComplete }: CardRevealProps) {
  const { locale, t } = useLocale();
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const flipTimer = setTimeout(() => setFlipped(true), 800);
    const completeTimer = setTimeout(() => onComplete(), 3500);
    return () => {
      clearTimeout(flipTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Pre-compute sparkle positions to avoid re-renders
  const sparkles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${20 + Math.random() * 60}%`,
        top: `${15 + Math.random() * 50}%`,
        char: ["\u2728", "\ud83c\udf1f", "\u2b50", "\ud83d\udcab", "\ud83c\udf08"][i % 5],
        delay: i * 0.08,
        size: Math.random() * 8 + 16,
      })),
    []
  );

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[100dvh] gap-7 px-6 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.p
        className="text-lg font-bold text-purple-700"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        {t("reveal.title")}
      </motion.p>

      {/* Card Container */}
      <div
        className="relative w-[220px] h-[330px] sm:w-[260px] sm:h-[390px]"
        style={{ perspective: 1200 }}
      >
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Card Back */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-200/60 glow-purple"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Image
              src="/images/card-back.webp"
              alt={t("reveal.backAlt")}
              fill
              className="object-cover"
              sizes="260px"
            />
          </div>

          {/* Card Front */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-200/60 glow-rainbow"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <Image
              src={card.image}
              alt={locale === "en" ? card.nameEn : card.name}
              fill
              className="object-cover"
              sizes="260px"
            />
          </div>
        </motion.div>
      </div>

      {/* Card Name */}
      {flipped && (
        <motion.div
          className="text-center space-y-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="text-xl font-bold text-purple-800">
            {card.number}. {locale === "en" ? card.nameEn : card.name}
          </p>
          <p className="text-sm text-purple-400 font-medium">
            {locale === "en" ? card.name : card.nameEn}
          </p>
        </motion.div>
      )}

      {/* Sparkle Effects */}
      {flipped &&
        sparkles.map((s) => (
          <motion.div
            key={s.id}
            className="absolute pointer-events-none"
            style={{ left: s.left, top: s.top, fontSize: s.size }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.4, 0],
              rotate: [0, 180],
            }}
            transition={{
              duration: 1.2,
              delay: s.delay,
              ease: "easeOut",
            }}
          >
            {s.char}
          </motion.div>
        ))}
    </motion.div>
  );
}
