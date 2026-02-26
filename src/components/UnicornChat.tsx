"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

interface UnicornChatProps {
  message: string;
  size?: "sm" | "md" | "lg";
}

export default function UnicornChat({ message, size = "md" }: UnicornChatProps) {
  const { t } = useLocale();
  const iconSize = size === "sm" ? 44 : size === "md" ? 56 : 72;

  return (
    <motion.div
      className="flex items-start gap-3 w-full max-w-sm mx-auto"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="relative shrink-0 rounded-full overflow-hidden border-2 border-purple-200/80 shadow-lg glow-purple"
        style={{ width: iconSize, height: iconSize }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/images/unicorn-chan.webp"
          alt={t("top.unicornAlt")}
          fill
          className="object-cover"
          sizes={`${iconSize}px`}
        />
      </motion.div>
      <div className="relative bg-white/90 backdrop-blur-md border border-white/80 rounded-2xl rounded-tl-sm px-4 py-3 shadow-md">
        <p className="text-sm leading-relaxed text-purple-900 font-medium">{message}</p>
        <div className="absolute -left-[7px] top-3 w-3 h-3 bg-white/90 border-l border-b border-white/80 rotate-[-45deg]" />
      </div>
    </motion.div>
  );
}
