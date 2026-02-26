"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export type Locale = "ja" | "en";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof typeof translations.ja) => string;
}

const translations = {
  ja: {
    // TopScreen
    "top.titleAlt": "ユニコーンちゃんの無責任ポジティブ占い",
    "top.unicornAlt": "ユニコーンちゃん",
    "top.chat": "やっほ〜！ユニコーンちゃんがきみの運勢、宇宙に聞いてきてあげるよ〜！",
    "top.cta": "運命を見る！",
    "top.disclaimer1": "※宇宙のお告げに従った無責任な占いです",
    "top.disclaimer2": "信じるものは救われる！知らんけど！",

    // GenreSelect
    "genre.chat": "どれが気になる〜？ピピッと来たやつ選びなよ！",

    // CardShuffle
    "shuffle.initial": "カードを選んでね〜！シャッフルしてもいいよ！",
    "shuffle.once": "おお〜いい感じにシャッフルしたね！",
    "shuffle.multiple": "何回シャッフルしても大丈夫だよ〜！直感で選んでね！",
    "shuffle.instruction": "1枚選んでタップしてね",
    "shuffle.cardAlt": "タロットカード",
    "shuffle.shuffling": "シャッフル中...",
    "shuffle.button": "シャッフルする",

    // CardReveal
    "reveal.title": "じゃじゃ〜ん！見ていこう〜！",
    "reveal.backAlt": "カード裏面",

    // ResultScreen
    "result.loading": "宇宙に聞いてるよ〜...",
    "result.luckyItem": "ラッキーアイテム",
    "result.luckyScore": "ラッキー度",
    "result.closing1": "まぁ宇宙がそう言ってるから間違いないっしょ！",
    "result.closing2": "知らんけど！",
    "result.shareButton": "結果をシェアする",

    // ShareScreen
    "share.message": "みんなにも教えてあげなよ！",
    "share.saveImage": "画像を保存",
    "share.shareX": "Xでシェア",
    "share.shareLINE": "LINEでシェア",
    "share.shareOther": "その他でシェア",
    "share.retry": "もう一度占う！",
    "share.generating": "画像生成中...",
    "share.failed": "画像生成に失敗しました",
    "share.cardTitle": "ユニコーンちゃんの無責任ポジティブ占い",
    "share.cardFooter": "宇宙がそう言ってるから間違いない！知らんけど！",
    "share.nativeTitle": "ユニコーンちゃんの占い結果",
    "share.tweetTemplate": "🦄 ユニコーンちゃんの占い結果！\n{genre} {genreName}で「{cardName}」のカードが出たよ！\n宇宙がそう言ってるから間違いない！知らんけど！\n\n#ユニコーン占い #都合のいい占い",
  },
  en: {
    // TopScreen
    "top.titleAlt": "Unicorn-chan's Irresponsibly Positive Fortune Telling",
    "top.unicornAlt": "Unicorn-chan",
    "top.chat": "Heyy~! Unicorn-chan will ask the universe about your fortune~!",
    "top.cta": "See Your Destiny!",
    "top.disclaimer1": "* An irresponsible fortune based on cosmic vibes",
    "top.disclaimer2": "Believe and you shall be saved! ...probably!",

    // GenreSelect
    "genre.chat": "Which one are you curious about~? Pick the one that speaks to you!",

    // CardShuffle
    "shuffle.initial": "Pick a card~! You can shuffle if you want!",
    "shuffle.once": "Ooh~ nice shuffle!",
    "shuffle.multiple": "Shuffle as many times as you like~! Trust your intuition!",
    "shuffle.instruction": "Tap one card to choose",
    "shuffle.cardAlt": "Tarot card",
    "shuffle.shuffling": "Shuffling...",
    "shuffle.button": "Shuffle",

    // CardReveal
    "reveal.title": "Ta-da~! Let's take a look~!",
    "reveal.backAlt": "Card back",

    // ResultScreen
    "result.loading": "Asking the universe~...",
    "result.luckyItem": "Lucky Item",
    "result.luckyScore": "Lucky Score",
    "result.closing1": "Well, the universe says so, it must be right!",
    "result.closing2": "...probably!",
    "result.shareButton": "Share Your Result",

    // ShareScreen
    "share.message": "Tell everyone about it!",
    "share.saveImage": "Save Image",
    "share.shareX": "Share on X",
    "share.shareLINE": "Share on LINE",
    "share.shareOther": "Share via...",
    "share.retry": "Try Again!",
    "share.generating": "Generating image...",
    "share.failed": "Failed to generate image",
    "share.cardTitle": "Unicorn-chan's Irresponsibly Positive Fortune",
    "share.cardFooter": "The universe says so, it must be right! ...probably!",
    "share.nativeTitle": "Unicorn-chan's Fortune Result",
    "share.tweetTemplate": "🦄 Unicorn-chan's Fortune Result!\nI drew the \"{cardName}\" card for {genreName}!\nThe universe says so, it must be right! ...probably!\n\n#UnicornFortune #PositiveVibesOnly",
  },
} as const;

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectLocale(): Locale {
  if (typeof window === "undefined") return "ja";
  const lang = navigator.language;
  return lang.startsWith("ja") ? "ja" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ja");

  useEffect(() => {
    setLocale(detectLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (key: keyof typeof translations.ja) => translations[locale][key],
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLocale must be used within LanguageProvider");
  return ctx;
}
