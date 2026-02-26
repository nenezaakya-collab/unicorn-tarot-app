"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <motion.button
      className="fixed top-4 right-4 z-50 flex items-center gap-1 px-3 py-1.5 glass-strong rounded-full border border-purple-200/60 shadow-md cursor-pointer text-sm font-bold text-purple-700"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      onClick={() => setLocale(locale === "ja" ? "en" : "ja")}
    >
      {locale === "ja" ? "EN" : "JA"}
    </motion.button>
  );
}
