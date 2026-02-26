"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import UnicornChat from "./UnicornChat";
import { useLocale } from "@/lib/i18n";

interface TopScreenProps {
  onStart: () => void;
}

export default function TopScreen({ onStart }: TopScreenProps) {
  const { t } = useLocale();

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[100dvh] gap-8 px-6 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Title Image */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{
          opacity: 1,
          y: [0, -6, 0],
          scale: 1,
        }}
        transition={{
          opacity: { delay: 0.2, duration: 0.6 },
          scale: { delay: 0.2, duration: 0.6, type: "spring", stiffness: 150 },
          y: { delay: 0.8, duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-[280px] sm:w-[320px] drop-shadow-sm"
      >
        <Image
          src="/images/title.webp"
          alt={t("top.titleAlt")}
          width={640}
          height={320}
          className="w-full h-auto"
          priority
        />
      </motion.div>

      {/* Unicorn Icon with glow ring */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.5 }}
      >
        <div className="relative">
          <div className="relative w-28 h-28 rounded-full overflow-hidden border-[3px] border-white/70 shadow-xl glow-rainbow">
            <Image
              src="/images/unicorn-chan.webp"
              alt={t("top.unicornAlt")}
              fill
              className="object-cover"
            />
          </div>
          {/* Decorative ring */}
          <motion.div
            className="absolute -inset-2 rounded-full border-2 border-purple-300/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* Chat bubble */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <UnicornChat
          message={t("top.chat")}
          size="md"
        />
      </motion.div>

      {/* CTA Button */}
      <motion.button
        className="btn-magic mt-2 px-10 py-4 text-white font-bold text-lg rounded-full cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        onClick={onStart}
      >
        {t("top.cta")}
      </motion.button>

      {/* Disclaimer */}
      <motion.p
        className="text-xs text-purple-500 text-center leading-relaxed -mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        {t("top.disclaimer1")}<br />
        {t("top.disclaimer2")}
      </motion.p>
    </motion.div>
  );
}
