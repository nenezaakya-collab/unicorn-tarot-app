import { NextResponse } from "next/server";
import { tarotCards, genres } from "@/data/cards";
import { buildFortunePrompt, getMockFortune, type FortuneResult } from "@/lib/fortune-prompt";

export async function POST(request: Request) {
  const { cardId, genreId, locale = "ja" } = await request.json();

  const card = tarotCards.find((c) => c.id === cardId);
  const genre = genres.find((g) => g.id === genreId);

  if (!card || !genre) {
    return NextResponse.json({ error: "Invalid card or genre" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // If no API key, return mock result
  if (!apiKey) {
    const mock = getMockFortune(card, genre, locale);
    return NextResponse.json(mock);
  }

  try {
    const prompt = buildFortunePrompt(card, genre, locale);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250514",
        max_tokens: 1024,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const data = await response.json();
    const text = data.content[0].text;

    // Parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not parse JSON from response");
    }

    const result: FortuneResult = JSON.parse(jsonMatch[0]);

    // Ensure luckyScore is 4 or 5
    if (result.luckyScore < 4) result.luckyScore = 4;
    if (result.luckyScore > 5) result.luckyScore = 5;

    return NextResponse.json(result);
  } catch {
    // Fallback to mock on any error
    const mock = getMockFortune(card, genre, locale);
    return NextResponse.json(mock);
  }
}
