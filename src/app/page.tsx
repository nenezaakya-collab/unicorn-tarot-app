"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { type TarotCard, type Genre } from "@/data/cards";
import { type FortuneResult } from "@/lib/fortune-prompt";
import ParticleEffect from "@/components/ParticleEffect";
import TopScreen from "@/components/TopScreen";
import GenreSelect from "@/components/GenreSelect";
import CardShuffle from "@/components/CardShuffle";
import CardReveal from "@/components/CardReveal";
import ResultScreen from "@/components/ResultScreen";
import ShareScreen from "@/components/ShareScreen";
import LanguageToggle from "@/components/LanguageToggle";

type Step = "top" | "genre" | "shuffle" | "reveal" | "result" | "share";

export default function Home() {
  const [step, setStep] = useState<Step>("top");
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [fortuneResult, setFortuneResult] = useState<FortuneResult | null>(null);

  const handleStart = useCallback(() => setStep("genre"), []);

  const handleGenreSelect = useCallback((genre: Genre) => {
    setSelectedGenre(genre);
    setStep("shuffle");
  }, []);

  const handleCardSelect = useCallback((card: TarotCard) => {
    setSelectedCard(card);
    setStep("reveal");
  }, []);

  const handleRevealComplete = useCallback(() => setStep("result"), []);

  const handleShare = useCallback((result: FortuneResult) => {
    setFortuneResult(result);
    setStep("share");
  }, []);

  const handleRetry = useCallback(() => {
    setSelectedGenre(null);
    setSelectedCard(null);
    setFortuneResult(null);
    setStep("top");
  }, []);

  return (
    <main className="bg-fantasy relative min-h-[100dvh] overflow-hidden">
      <LanguageToggle />
      <ParticleEffect />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {step === "top" && <TopScreen key="top" onStart={handleStart} />}
          {step === "genre" && <GenreSelect key="genre" onSelect={handleGenreSelect} />}
          {step === "shuffle" && <CardShuffle key="shuffle" onSelect={handleCardSelect} />}
          {step === "reveal" && selectedCard && (
            <CardReveal key="reveal" card={selectedCard} onComplete={handleRevealComplete} />
          )}
          {step === "result" && selectedCard && selectedGenre && (
            <ResultScreen key="result" card={selectedCard} genre={selectedGenre} onShare={handleShare} />
          )}
          {step === "share" && selectedCard && selectedGenre && fortuneResult && (
            <ShareScreen key="share" card={selectedCard} genre={selectedGenre} result={fortuneResult} onRetry={handleRetry} />
          )}
        </AnimatePresence>
      </div>
      <footer className="absolute bottom-0 inset-x-0 z-10 py-3 text-center text-[10px] text-purple-400/60 flex items-center justify-center gap-3">
        <span>&copy; 2026</span>
        <span>·</span>
        <a href="https://kanacle.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition-colors">kanacle.com</a>
      </footer>
    </main>
  );
}
