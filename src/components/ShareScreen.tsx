"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import { type TarotCard, type Genre } from "@/data/cards";
import { type FortuneResult } from "@/lib/fortune-prompt";
import { useLocale } from "@/lib/i18n";

interface ShareScreenProps {
  card: TarotCard;
  genre: Genre;
  result: FortuneResult;
  onRetry: () => void;
}

export default function ShareScreen({ card, genre, result, onRetry }: ShareScreenProps) {
  const { locale, t } = useLocale();
  const cardRef = useRef<HTMLDivElement>(null);
  const [shareImage, setShareImage] = useState<string | null>(null);
  const [generating, setGenerating] = useState(true);

  const cardName = locale === "en" ? card.nameEn : card.name;
  const genreName = locale === "en" ? genre.nameEn : genre.name;

  useEffect(() => {
    async function generateImage() {
      if (!cardRef.current) return;
      try {
        const canvas = await html2canvas(cardRef.current, {
          scale: 2,
          useCORS: true,
          backgroundColor: null,
          logging: false,
        });
        setShareImage(canvas.toDataURL("image/png"));
      } catch (e) {
        console.error("Share image generation failed:", e);
      } finally {
        setGenerating(false);
      }
    }
    const timer = setTimeout(generateImage, 500);
    return () => clearTimeout(timer);
  }, []);

  const shareText = t("share.tweetTemplate")
    .replace("{genre}", genre.emoji)
    .replace("{genreName}", genreName)
    .replace("{cardName}", cardName);

  const handleSaveImage = useCallback(() => {
    if (!shareImage) return;
    const link = document.createElement("a");
    link.download = "unicorn-tarot-result.png";
    link.href = shareImage;
    link.click();
  }, [shareImage]);

  const handleShareX = useCallback(() => {
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  }, [shareText]);

  const handleShareLINE = useCallback(() => {
    const url = `https://social-plugins.line.me/lineit/share?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  }, [shareText]);

  const handleNativeShare = useCallback(async () => {
    if (!navigator.share) return;
    try {
      if (shareImage) {
        const blob = await (await fetch(shareImage)).blob();
        const file = new File([blob], "unicorn-tarot-result.png", { type: "image/png" });
        await navigator.share({
          title: t("share.nativeTitle"),
          text: shareText,
          files: [file],
        });
      } else {
        await navigator.share({
          title: t("share.nativeTitle"),
          text: shareText,
        });
      }
    } catch { /* cancelled */ }
  }, [shareImage, shareText, t]);

  // Truncate long messages for the share card
  const truncatedMessage = result.message.length > 140
    ? result.message.slice(0, 140) + "..."
    : result.message;

  return (
    <motion.div
      className="flex flex-col items-center min-h-[100dvh] gap-5 px-6 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hidden share card for html2canvas capture */}
      <div style={{ position: "fixed", left: "-9999px", top: 0 }}>
        <div
          ref={cardRef}
          style={{
            width: 480,
            height: 720,
            background: "linear-gradient(135deg, #e8d5f5 0%, #f5e0ed 25%, #dde4f9 50%, #f5e6f0 75%, #e8d5f5 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "28px 24px",
            fontFamily: '"Zen Maru Gothic", "Hiragino Sans", "Noto Sans JP", sans-serif',
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative border */}
          <div style={{
            position: "absolute",
            inset: 8,
            border: "2px solid rgba(168, 85, 247, 0.15)",
            borderRadius: 20,
            pointerEvents: "none",
          }} />

          {/* Genre tag */}
          <div style={{
            background: "rgba(255,255,255,0.7)",
            borderRadius: 999,
            padding: "6px 20px",
            fontSize: 14,
            color: "#7c3aed",
            fontWeight: 700,
            marginBottom: 16,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            lineHeight: 1.4,
          }}>
            <span style={{ fontSize: 16 }}>{genre.emoji}</span>
            <span>{genreName}</span>
          </div>

          {/* Tarot card image */}
          <div style={{
            width: 120,
            height: 180,
            borderRadius: 12,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(168, 85, 247, 0.25)",
            border: "2px solid rgba(255,255,255,0.7)",
            marginBottom: 12,
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          {/* Card name */}
          <p style={{ fontSize: 18, fontWeight: 700, color: "#581c87", margin: "0 0 2px" }}>
            {card.number}. {cardName}
          </p>
          <p style={{ fontSize: 11, color: "#a78bfa", margin: "0 0 16px", fontWeight: 500 }}>
            {locale === "en" ? card.name : card.nameEn}
          </p>

          {/* Message */}
          <div style={{
            background: "rgba(255,255,255,0.65)",
            borderRadius: 16,
            padding: "14px 18px",
            width: "100%",
            marginBottom: 14,
          }}>
            <p style={{
              fontSize: 13,
              lineHeight: 1.7,
              color: "#581c87",
              fontWeight: 500,
              margin: 0,
            }}>
              {truncatedMessage}
            </p>
          </div>

          {/* Lucky item & score */}
          <div style={{
            display: "flex",
            gap: 24,
            marginBottom: 16,
          }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 10, color: "#a78bfa", margin: "0 0 2px", fontWeight: 500 }}>{t("result.luckyItem")}</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#581c87", margin: 0 }}>
                {result.luckyItem}
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 10, color: "#a78bfa", margin: "0 0 2px", fontWeight: 500 }}>{t("result.luckyScore")}</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: "#eab308", margin: 0, letterSpacing: 2 }}>
                {"★".repeat(result.luckyScore)}
                <span style={{ color: "#d8b4fe" }}>{"★".repeat(5 - result.luckyScore)}</span>
              </p>
            </div>
          </div>

          {/* Footer branding */}
          <div style={{ marginTop: "auto", textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "#7c3aed", fontWeight: 700, margin: "0 0 4px" }}>
              {t("share.cardTitle")}
            </p>
            <p style={{ fontSize: 9, color: "#a78bfa", margin: 0 }}>
              {t("share.cardFooter")}
            </p>
          </div>
        </div>
      </div>

      {/* Unicorn message */}
      <motion.div
        className="flex items-center gap-2.5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-purple-200/80 shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/unicorn-chan.webp" alt={t("top.unicornAlt")} className="w-full h-full object-cover" />
        </div>
        <p className="text-base font-bold text-purple-800">
          {t("share.message")}
        </p>
      </motion.div>

      {/* Image preview */}
      <motion.div
        className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-purple-200/40"
        style={{ width: 240, height: 360 }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        {generating ? (
          <div className="flex items-center justify-center w-full h-full glass">
            <motion.span
              className="text-3xl"
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{
                rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                scale: { duration: 1.5, repeat: Infinity },
              }}
            >
              🦄
            </motion.span>
          </div>
        ) : shareImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shareImage} alt={t("share.saveImage")} className="w-full h-full object-contain" />
        ) : (
          <div className="flex items-center justify-center w-full h-full glass">
            <p className="text-purple-400 text-sm">{t("share.failed")}</p>
          </div>
        )}
      </motion.div>

      {/* Action buttons */}
      <motion.div
        className="flex flex-col gap-2.5 w-full max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {shareImage && (
          <button
            className="flex items-center justify-center gap-2.5 px-6 py-3.5 glass-strong text-purple-700 font-bold rounded-full shadow-md border border-purple-200/60 active:scale-95 transition-all cursor-pointer"
            onClick={handleSaveImage}
          >
            {t("share.saveImage")}
          </button>
        )}

        <button
          className="flex items-center justify-center gap-2.5 px-6 py-3 bg-black text-white font-bold rounded-full shadow-lg hover:bg-gray-800 active:scale-95 transition-all cursor-pointer"
          onClick={handleShareX}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          {t("share.shareX")}
        </button>

        <button
          className="flex items-center justify-center gap-2.5 px-6 py-3 bg-[#06C755] text-white font-bold rounded-full shadow-lg hover:bg-[#05b34c] active:scale-95 transition-all cursor-pointer"
          onClick={handleShareLINE}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
          </svg>
          {t("share.shareLINE")}
        </button>

        {typeof navigator !== "undefined" && "share" in navigator && (
          <button
            className="flex items-center justify-center gap-2.5 px-6 py-3 glass text-purple-700 font-bold rounded-full shadow-md border border-purple-200/40 active:scale-95 transition-all cursor-pointer"
            onClick={handleNativeShare}
          >
            {t("share.shareOther")}
          </button>
        )}
      </motion.div>

      <motion.button
        className="btn-magic mt-1 px-10 py-3.5 text-white font-bold text-lg rounded-full cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        onClick={onRetry}
      >
        {t("share.retry")}
      </motion.button>
    </motion.div>
  );
}
