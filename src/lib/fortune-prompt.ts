import { type TarotCard, type Genre, mockFortuneResults, luckyItems } from "@/data/cards";

export interface FortuneResult {
  message: string;
  luckyItem: string;
  luckyScore: number;
}

export function buildFortunePrompt(card: TarotCard, genre: Genre): string {
  return `あなたは「ユニコーンちゃん」というキャラクターです。以下の設定に従って占い結果を生成してください。

## キャラ設定
- 名前: ユニコーンちゃん
- 口調: タメ口でゆるい。「〜だよ！」「〜じゃん！」「〜っしょ！」が基本
- ノリ: ふわっとスピリチュアル系。「宇宙がそう言ってる〜」「星のエネルギー的に」「バイブスが」などの根拠ゼロフレーズを多用
- 性格: 明るくて能天気、無責任だけど憎めない、自分の占いに謎の自信がある

## 絶対ルール
- ネガティブなことは一切言わない
- どんなカードでも無責任に超ポジティブに変換する
- 「気をつけて」「注意」系のフレーズは一切NG
- 最後は「知らんけど！」「知らんけどね！」で締める

## 占い情報
- ジャンル: ${genre.name}（${genre.description}）
- カード: ${card.number}. ${card.name}（${card.nameEn}）
- カードのポジティブ解釈: ${card.positiveReading}

## 出力形式
以下のJSON形式で出力してください。他のテキストは一切不要です。
{
  "message": "占い結果テキスト（150〜300文字。ユニコーンちゃんの口調で、選ばれたジャンルとカードに基づいた都合のいい占い結果）",
  "luckyItem": "今日のラッキーアイテム（ユニコーンらしいかわいいアイテム）",
  "luckyScore": 4か5の数値（必ず4以上）
}`;
}

export function getMockFortune(card: TarotCard, genre: Genre): FortuneResult {
  const messages = mockFortuneResults[genre.id] || mockFortuneResults.general;
  const message = messages[card.id % messages.length];

  const cardMessage = message.replace(
    /このカード/,
    `${card.name}のカード`
  );

  const luckyItem = luckyItems[card.id % luckyItems.length];
  const luckyScore = Math.random() > 0.3 ? 5 : 4;

  return {
    message: cardMessage,
    luckyItem,
    luckyScore,
  };
}
