import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

async function fetchGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  // Use older User-Agent to get WOFF (not WOFF2) which Satori supports
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`,
    { headers: { "User-Agent": "Mozilla/5.0 (BB10; Touch) AppleWebKit/537.10+ (KHTML, like Gecko) Version/10.0.9.2372 Mobile Safari/537.10+" } }
  ).then(r => r.text());

  const url = css.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/)?.[1];
  if (!url) return null;
  return fetch(url).then(r => r.arrayBuffer());
}

export const runtime = "nodejs";
export const alt = "ユニコーンちゃんの無責任ポジティブ占い";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Load unicorn icon (PNG)
  const iconData = await readFile(join(process.cwd(), "public/favicon.png"));
  const iconSrc = `data:image/png;base64,${iconData.toString("base64")}`;

  // Fetch Zen Maru Gothic font (only the characters we need, in WOFF format)
  const chars = "ユニコーンちゃの無責任ポジティブ占い都合良こと言しかわ！知らけど宇宙お告げに従った";
  const fontBold = await fetchGoogleFont("Zen Maru Gothic", 700, chars);
  const fontMedium = await fetchGoogleFont("Zen Maru Gothic", 500, chars);

  const fonts = [
    ...(fontBold ? [{ name: "Zen Maru Gothic", data: fontBold, style: "normal" as const, weight: 700 as const }] : []),
    ...(fontMedium ? [{ name: "Zen Maru Gothic", data: fontMedium, style: "normal" as const, weight: 500 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #e8d5f5 0%, #f0d4e8 30%, #dde4f9 60%, #f5e6f0 100%)",
          fontFamily: '"Zen Maru Gothic"',
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blurred orbs */}
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(244, 114, 182, 0.15)",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: -100,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(129, 140, 248, 0.15)",
            filter: "blur(60px)",
          }}
        />

        {/* Unicorn icon */}
        <img
          src={iconSrc}
          width={130}
          height={130}
          style={{
            borderRadius: "50%",
            border: "4px solid rgba(255,255,255,0.7)",
            boxShadow: "0 4px 30px rgba(168, 85, 247, 0.25)",
            marginBottom: 28,
          }}
        />

        {/* Title */}
        <p
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "#581c87",
            margin: "0 0 12px",
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          ユニコーンちゃんの無責任ポジティブ占い
        </p>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 24,
            fontWeight: 500,
            color: "#7c3aed",
            margin: 0,
            textAlign: "center",
          }}
        >
          都合のいいことしか言わない！知らんけど！
        </p>
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}
