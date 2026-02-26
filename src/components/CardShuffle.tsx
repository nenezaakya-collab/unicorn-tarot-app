"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { type TarotCard, tarotCards } from "@/data/cards";
import UnicornChat from "./UnicornChat";
import { useLocale } from "@/lib/i18n";

interface CardShuffleProps {
  onSelect: (card: TarotCard) => void;
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function CardShuffle({ onSelect }: CardShuffleProps) {
  const { t } = useLocale();
  const [isShuffling, setIsShuffling] = useState(false);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [displayCards, setDisplayCards] = useState<TarotCard[]>(() => {
    const count = Math.floor(Math.random() * 3) + 5;
    return shuffleArray(tarotCards).slice(0, count);
  });

  const handleShuffle = () => {
    setIsShuffling(true);
    setShuffleCount((c) => c + 1);
    setTimeout(() => {
      const count = Math.floor(Math.random() * 3) + 5;
      setDisplayCards(shuffleArray(tarotCards).slice(0, count));
      setIsShuffling(false);
    }, 600);
  };

  const unicornMessage = useMemo(() => {
    if (shuffleCount === 0) return t("shuffle.initial");
    if (shuffleCount === 1) return t("shuffle.once");
    return t("shuffle.multiple");
  }, [shuffleCount, t]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[100dvh] gap-6 px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      <UnicornChat message={unicornMessage} size="sm" />

      <p className="text-xs text-purple-400 font-medium -mt-2">
        {t("shuffle.instruction")}
      </p>

      <div className="flex gap-3 justify-center flex-wrap max-w-md px-2">
        <AnimatePresence mode="popLayout">
          {displayCards.map((card, i) => (
            <motion.button
              key={`${card.id}-${shuffleCount}`}
              className="relative w-[80px] h-[120px] sm:w-[96px] sm:h-[144px] rounded-xl overflow-hidden shadow-lg border-2 border-purple-200/60 cursor-pointer glow-purple"
              initial={{ opacity: 0, rotateY: 180, scale: 0.5 }}
              animate={{
                opacity: 1,
                rotateY: 0,
                scale: 1,
                transition: {
                  delay: i * 0.07,
                  duration: 0.45,
                  type: "spring",
                  stiffness: 200,
                  damping: 18,
                },
              }}
              exit={{ opacity: 0, scale: 0.5, y: 20, transition: { duration: 0.2 } }}
              whileHover={{
                y: -10,
                scale: 1.06,
                boxShadow: "0 12px 30px rgba(168, 85, 247, 0.35)",
              }}
              whileTap={{ scale: 0.92 }}
              onClick={() => !isShuffling && onSelect(card)}
              disabled={isShuffling}
            >
              <Image
                src="/images/card-back.webp"
                alt={t("shuffle.cardAlt")}
                fill
                className="object-cover"
                sizes="96px"
              />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <motion.button
        className="mt-1 px-7 py-3 glass text-purple-700 font-bold rounded-full shadow-md cursor-pointer border border-purple-200/40"
        whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(168, 85, 247, 0.15)" }}
        whileTap={{ scale: 0.94 }}
        onClick={handleShuffle}
        disabled={isShuffling}
      >
        {isShuffling ? t("shuffle.shuffling") : t("shuffle.button")}
      </motion.button>
    </motion.div>
  );
}
