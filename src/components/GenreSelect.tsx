"use client";

import { motion } from "framer-motion";
import { type Genre, genres } from "@/data/cards";
import UnicornChat from "./UnicornChat";
import { useLocale } from "@/lib/i18n";

interface GenreSelectProps {
  onSelect: (genre: Genre) => void;
}

const genreGradients = [
  "from-pink-200/80 to-rose-100/60",
  "from-fuchsia-200/80 to-pink-100/60",
  "from-indigo-200/80 to-blue-100/60",
  "from-violet-200/80 to-purple-100/60",
];

export default function GenreSelect({ onSelect }: GenreSelectProps) {
  const { locale, t } = useLocale();

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[100dvh] gap-8 px-6 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
    >
      <UnicornChat
        message={t("genre.chat")}
        size="md"
      />

      <div className="grid grid-cols-2 gap-4 w-full max-w-xs mt-2">
        {genres.map((genre, i) => (
          <motion.button
            key={genre.id}
            className={`flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl bg-gradient-to-br ${genreGradients[i]} glass border border-white/50 shadow-md cursor-pointer`}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.3 + i * 0.1,
              type: "spring",
              stiffness: 200,
              damping: 18,
            }}
            whileHover={{
              scale: 1.06,
              boxShadow: "0 8px 30px rgba(168, 85, 247, 0.25)",
            }}
            whileTap={{ scale: 0.94 }}
            onClick={() => onSelect(genre)}
          >
            <span className="text-3xl drop-shadow-sm">{genre.emoji}</span>
            <span className="font-bold text-purple-800 text-[0.95rem]">
              {locale === "en" ? genre.nameEn : genre.name}
            </span>
            <span className="text-xs text-purple-500/80 font-medium">
              {locale === "en" ? genre.descriptionEn : genre.description}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
