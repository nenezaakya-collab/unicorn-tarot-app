import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const zenMaruGothic = Zen_Maru_Gothic({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-zen-maru",
});

export const metadata: Metadata = {
  title: "都合のいいことしか言わない占い | ユニコーンちゃんの無責任ポジティブ占い",
  description:
    "ユニコーンちゃんが宇宙に聞いた、都合のいいことしか言わないタロット占い。ネガティブ結果は一切なし！",
  manifest: "/manifest.json",
  icons: {
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ユニコーン占い",
  },
  openGraph: {
    title: "都合のいいことしか言わない占い",
    description: "ユニコーンちゃんの無責任ポジティブ占い。宇宙がそう言ってるから間違いない！知らんけど！",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#a78bfa" />
      </head>
      <body className={`${zenMaruGothic.variable} font-sans antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
