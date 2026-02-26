"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { type TarotCard, type Genre } from "@/data/cards";
import { type FortuneResult, getMockFortune } from "@/lib/fortune-prompt";
import { useLocale } from "@/lib/i18n";

interface ResultScreenProps {
  card: TarotCard;
  genre: Genre;
  onShare: (result: FortuneResult) => void;
}

export default function ResultScreen({ card, genre, onShare }: ResultScreenProps) {
  const { locale, t } = useLocale();
  const [result, setResult] = useState<FortuneResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchFortune() {
      try {
        const res = await fetch("/api/fortune", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cardId: card.id, genreId: genre.id, locale }),
        });
        if (!res.ok) throw new Error("API error");
        const data: FortuneResult = await res.json();
        if (!cancelled) { setResult(data); setLoading(false); }
      } catch {
        if (!cancelled) { setResult(getMockFortune(card, genre, locale)); setLoading(false); }
      }
    }

    fetchFortune();
    return () => { cancelled = true; };
  }, [card, genre, locale]);

  const cardName = locale === "en" ? card.nameEn : card.name;
  const cardSub = locale === "en" ? card.name : card.nameEn;
  const genreName = locale === "en" ? genre.nameEn : genre.name;
  const genreDesc = locale === "en" ? genre.descriptionEn : genre.description;

  return (
    <motion.div
      className="flex flex-col items-center min-h-[100dvh] gap-5 px-5 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Card Display */}
      <motion.div
        className="relative w-[150px] h-[225px] rounded-2xl overflow-hidden shadow-xl border-2 border-purple-200/60 glow-rainbow"
        initial={{ y: -20, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 18 }}
      >
        <Image
          src={card.image}
          alt={cardName}
          fill
          className="object-cover"
          sizes="150px"
        />
      </motion.div>

      <motion.div
        className="text-center space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-lg font-bold text-purple-800">
          {card.number}. {cardName}
        </p>
        <p className="text-xs text-purple-400 font-medium">{cardSub}</p>
        <p className="text-xs text-purple-400/70">
          {genre.emoji} {genreName}({genreDesc})
        </p>
      </motion.div>

      {/* Loading */}
      {loading ? (
        <motion.div
          className="flex flex-col items-center gap-3 py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="text-5xl"
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ rotate: { duration: 2, repeat: Infinity, ease: "linear" }, scale: { duration: 1.5, repeat: Infinity } }}
          >
            🦄
          </motion.div>
          <p className="text-purple-500 font-medium text-sm">{t("result.loading")}</p>
        </motion.div>
      ) : result ? (
        <motion.div
          className="w-full max-w-sm space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          {/* Fortune Message */}
          <div className="flex items-start gap-3">
            <motion.div
              className="relative shrink-0 w-11 h-11 rounded-full overflow-hidden border-2 border-purple-200/80 shadow-md glow-purple"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Image
                src="/images/unicorn-chan.webp"
                alt={t("top.unicornAlt")}
                fill
                className="object-cover"
                sizes="44px"
              />
            </motion.div>
            <div className="relative bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl rounded-tl-sm px-4 py-3 shadow-md flex-1">
              <p className="text-sm leading-[1.75] text-purple-900 font-medium">
                {result.message}
              </p>
              <div className="absolute -left-[7px] top-3 w-3 h-3 bg-white/90 border-l border-b border-white/80 rotate-[-45deg]" />
            </div>
          </div>

          {/* Lucky Item & Score */}
          <motion.div
            className="glass-strong rounded-2xl p-4 shadow-sm space-y-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🎁</span>
              <div>
                <p className="text-[11px] text-purple-400 font-medium">{t("result.luckyItem")}</p>
                <p className="font-bold text-purple-800 text-sm">{result.luckyItem}</p>
              </div>
            </div>
            <div className="border-t border-purple-100/50" />
            <div className="flex items-center gap-3">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-[11px] text-purple-400 font-medium">{t("result.luckyScore")}</p>
                <p className="font-bold text-yellow-400 text-lg tracking-widest drop-shadow-sm">
                  {"★".repeat(result.luckyScore)}
                  <span className="text-purple-200">{"★".repeat(5 - result.luckyScore)}</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Closing */}
          <motion.p
            className="text-center text-sm text-purple-500 font-medium pt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {t("result.closing1")}<br />{t("result.closing2")}
          </motion.p>
        </motion.div>
      ) : null}

      {!loading && (
        <motion.button
          className="btn-magic mt-3 px-9 py-3.5 text-white font-bold rounded-full cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          onClick={() => result && onShare(result)}
        >
          {t("result.shareButton")}
        </motion.button>
      )}
    </motion.div>
  );
}
