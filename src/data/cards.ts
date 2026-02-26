export interface TarotCard {
  id: number;
  number: string;
  name: string;
  nameEn: string;
  positiveReading: string;
  positiveReadingEn: string;
  image: string;
}

export const tarotCards: TarotCard[] = [
  {
    id: 0,
    number: "0",
    name: "愚者",
    nameEn: "The Fool",
    positiveReading: "自由・新たな旅立ち・無限の可能性",
    positiveReadingEn: "Freedom, new beginnings, infinite possibilities",
    image: "/images/tarot/card-1-fool.webp",
  },
  {
    id: 1,
    number: "I",
    name: "魔術師",
    nameEn: "The Magician",
    positiveReading: "才能・創造力・実現する力",
    positiveReadingEn: "Talent, creativity, power to manifest",
    image: "/images/tarot/card-2-magician.webp",
  },
  {
    id: 2,
    number: "II",
    name: "女教皇",
    nameEn: "The High Priestess",
    positiveReading: "知性・直感・内なる声",
    positiveReadingEn: "Wisdom, intuition, inner voice",
    image: "/images/tarot/card-3-high-priestess.webp",
  },
  {
    id: 3,
    number: "III",
    name: "女帝",
    nameEn: "The Empress",
    positiveReading: "豊穣・愛情・母性・繁栄",
    positiveReadingEn: "Abundance, love, nurturing, prosperity",
    image: "/images/tarot/card-4-empress.webp",
  },
  {
    id: 4,
    number: "IV",
    name: "皇帝",
    nameEn: "The Emperor",
    positiveReading: "権威・リーダーシップ・安定",
    positiveReadingEn: "Authority, leadership, stability",
    image: "/images/tarot/card-5-emperor.webp",
  },
  {
    id: 5,
    number: "V",
    name: "教皇",
    nameEn: "The Hierophant",
    positiveReading: "導き・信頼・精神的な成長",
    positiveReadingEn: "Guidance, trust, spiritual growth",
    image: "/images/tarot/card-6-hierophant.webp",
  },
  {
    id: 6,
    number: "VI",
    name: "恋人たち",
    nameEn: "The Lovers",
    positiveReading: "愛情・絆・調和・選択",
    positiveReadingEn: "Love, bonds, harmony, choices",
    image: "/images/tarot/card-7-lovers.webp",
  },
  {
    id: 7,
    number: "VII",
    name: "戦車",
    nameEn: "The Chariot",
    positiveReading: "勝利・前進・意志の力",
    positiveReadingEn: "Victory, progress, willpower",
    image: "/images/tarot/card-8-chariot.webp",
  },
  {
    id: 8,
    number: "VIII",
    name: "力",
    nameEn: "Strength",
    positiveReading: "内なる強さ・勇気・忍耐",
    positiveReadingEn: "Inner strength, courage, patience",
    image: "/images/tarot/card-9-strength.webp",
  },
  {
    id: 9,
    number: "IX",
    name: "隠者",
    nameEn: "The Hermit",
    positiveReading: "内省・知恵・自分だけの答え",
    positiveReadingEn: "Introspection, wisdom, finding your own answers",
    image: "/images/tarot/card-10-hermit.webp",
  },
  {
    id: 10,
    number: "X",
    name: "運命の輪",
    nameEn: "Wheel of Fortune",
    positiveReading: "転機・幸運の到来・好転",
    positiveReadingEn: "Turning point, fortune arriving, things looking up",
    image: "/images/tarot/card-11-wheel.webp",
  },
  {
    id: 11,
    number: "XI",
    name: "正義",
    nameEn: "Justice",
    positiveReading: "公正・バランス・正しい報い",
    positiveReadingEn: "Fairness, balance, righteous rewards",
    image: "/images/tarot/card-12-justice.webp",
  },
  {
    id: 12,
    number: "XII",
    name: "吊された男",
    nameEn: "The Hanged Man",
    positiveReading: "新たな視点・悟り・忍耐の先の成功",
    positiveReadingEn: "New perspectives, enlightenment, success through patience",
    image: "/images/tarot/card-13-hanged-man.webp",
  },
  {
    id: 13,
    number: "XIII",
    name: "死神",
    nameEn: "Death",
    positiveReading: "再生・変容・新しい始まり",
    positiveReadingEn: "Rebirth, transformation, new beginnings",
    image: "/images/tarot/card-14-death.webp",
  },
  {
    id: 14,
    number: "XIV",
    name: "節制",
    nameEn: "Temperance",
    positiveReading: "調和・癒し・バランスの取れた幸福",
    positiveReadingEn: "Harmony, healing, balanced happiness",
    image: "/images/tarot/card-15-temperance.webp",
  },
  {
    id: 15,
    number: "XV",
    name: "悪魔",
    nameEn: "The Devil",
    positiveReading: "情熱・魅力・欲望を力に変える",
    positiveReadingEn: "Passion, charm, turning desire into power",
    image: "/images/tarot/card-16-devil.webp",
  },
  {
    id: 16,
    number: "XVI",
    name: "塔",
    nameEn: "The Tower",
    positiveReading: "突破・古い殻を破る・劇的な好転",
    positiveReadingEn: "Breakthrough, breaking free, dramatic improvement",
    image: "/images/tarot/card-17-tower.webp",
  },
  {
    id: 17,
    number: "XVII",
    name: "星",
    nameEn: "The Star",
    positiveReading: "希望・インスピレーション・輝く未来",
    positiveReadingEn: "Hope, inspiration, a bright future",
    image: "/images/tarot/card-18-star.webp",
  },
  {
    id: 18,
    number: "XVIII",
    name: "月",
    nameEn: "The Moon",
    positiveReading: "直感・神秘的な導き・想像力",
    positiveReadingEn: "Intuition, mystical guidance, imagination",
    image: "/images/tarot/card-19-moon.webp",
  },
  {
    id: 19,
    number: "XIX",
    name: "太陽",
    nameEn: "The Sun",
    positiveReading: "成功・喜び・最高の幸運",
    positiveReadingEn: "Success, joy, the greatest fortune",
    image: "/images/tarot/card-20-sun.webp",
  },
  {
    id: 20,
    number: "XX",
    name: "審判",
    nameEn: "Judgement",
    positiveReading: "覚醒・復活・大きな転換点",
    positiveReadingEn: "Awakening, revival, major turning point",
    image: "/images/tarot/card-21-judgement.webp",
  },
  {
    id: 21,
    number: "XXI",
    name: "世界",
    nameEn: "The World",
    positiveReading: "完成・達成・全てがうまくいく",
    positiveReadingEn: "Completion, achievement, everything working out",
    image: "/images/tarot/card-22-world.webp",
  },
];

export interface Genre {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  description: string;
  descriptionEn: string;
}

export const genres: Genre[] = [
  {
    id: "love-unrequited",
    name: "恋愛運",
    nameEn: "Love",
    emoji: "💗",
    description: "片思い",
    descriptionEn: "Crush",
  },
  {
    id: "love-mutual",
    name: "恋愛運",
    nameEn: "Love",
    emoji: "💕",
    description: "両想い",
    descriptionEn: "Relationship",
  },
  {
    id: "work",
    name: "仕事運",
    nameEn: "Career",
    emoji: "✨",
    description: "キャリア",
    descriptionEn: "Work",
  },
  {
    id: "general",
    name: "総合運",
    nameEn: "General",
    emoji: "🌈",
    description: "ぜんぶ",
    descriptionEn: "Everything",
  },
];

export const mockFortuneResults: Record<string, string[]> = {
  "love-unrequited": [
    "え〜！このカード最高じゃん！きみの片思い、めっちゃいい感じに進むよ〜！相手もきみのこと気になってるっぽいバイブス出てるし、ちょっとしたきっかけで一気に距離縮まるやつだよこれ！宇宙のエネルギー的に、今のきみめっちゃ魅力的に輝いてるから、自信持っていこ〜！",
    "おおお！このカードきたってことは、片思いに超追い風きてるよ〜！きみが思ってるよりずっと、相手との縁は強いんだよね。星の配置的にも、近いうちにドキドキする展開がありそう！とにかく今のきみは最高にかわいいから、そのままでOK！",
    "やば〜い！めっちゃいいカード引いたね！片思いの相手ときみの間に、虹色の糸が見えるよ〜！宇宙が全力でくっつけようとしてるから、もうちょっとだけ待ってて！きっといい感じになるから！",
  ],
  "love-mutual": [
    "きゃ〜！このカードが出たってことは、ふたりの関係がもっともっと深くなるってこと！もう宇宙がふたりのこと全力で推してるから！一緒にいる時間がどんどん特別になっていくし、お互いの良いところがもっと見えてくるよ〜！",
    "うわ〜いいね〜！ふたりの愛情運、天井知らずだよ！このカードは「もっとラブラブになれるよ〜」って宇宙が言ってるやつ！デートとか一緒の時間を大切にしたら、さらにキュンキュンする展開が待ってるよ〜！",
    "最高じゃん！ふたりの関係、星たちがめっちゃ祝福してるよ〜！このカードが出たってことは、ふたりの絆がさらにパワーアップするってこと！一緒にいるだけで幸せオーラがあふれちゃうやつ！",
  ],
  work: [
    "おっ！仕事運やばいよこれ！きみの才能が大爆発する時期きてるって宇宙が言ってる！周りの人もきみの実力に気づき始めてるし、チャンスがどんどん転がり込んでくるよ〜！自信持って突き進んじゃいなよ！",
    "すご〜い！このカード引くなんてさすがだね！仕事でめっちゃいいことあるよ！きみの頑張りがちゃんと認められて、ステップアップできるチャンスが来るから！宇宙がきみの味方してるんだから、何やってもうまくいくって！",
    "え、このカード？仕事運最強のやつじゃん！きみが今やってること、全部正解だから安心して〜！新しいアイデアとかスキルとか、どんどん身についちゃうし、周りからの評価もうなぎのぼりだよ！",
  ],
  general: [
    "わ〜い！総合運めっちゃいいじゃん！きみの周りにキラキラしたエネルギーがいっぱい集まってきてるよ〜！何やってもうまくいく時期だから、気になることはどんどんチャレンジしちゃいなよ！宇宙がきみのこと全力応援してるから！",
    "すっごいカード引いたね！総合的にめちゃくちゃツイてるよきみ！運気の波に乗ってるから、直感を信じて動いてみて！「なんかいいかも」って思ったことは全部正解だから！宇宙がそう言ってるもん！",
    "やった〜！きみの運気、虹色に輝いてるよ〜！全体的にいいことだらけの時期だから、毎日をめいっぱい楽しんじゃおう！ラッキーなことがポンポン起きちゃうかも！",
  ],
};

export const luckyItems = [
  "レインボーのアクセサリー",
  "パステルカラーのハンカチ",
  "星型のチョコレート",
  "キラキラのリップグロス",
  "虹色のペン",
  "お気に入りの音楽プレイリスト",
  "ラベンダーの香りのもの",
  "ピンクのマグカップ",
  "クリスタルのキーホルダー",
  "ふわふわのクッション",
  "水色のヘアゴム",
  "ユニコーンのシール",
  "ハート型のクッキー",
  "お花のブーケ",
  "月のモチーフのアクセサリー",
  "きらきらのネイル",
  "ミントティー",
  "虹色のキャンディ",
  "星座モチーフの雑貨",
  "パールのピアス",
];

export const mockFortuneResultsEn: Record<string, string[]> = {
  "love-unrequited": [
    "OMG! This card is amazing! Your crush is totally going somewhere awesome~! The vibes say they're already noticing you, and just a little spark could bring you two way closer! The universe says you're radiating mega charm right now, so go get 'em~!",
    "Ooooh! This card means your crush has MAJOR tailwinds~! Your connection is stronger than you think! The stars say something exciting is coming soon! You're looking absolutely adorable right now, so just be yourself~!",
    "Whoa~! What an incredible card! I can see a rainbow thread between you and your crush~! The universe is doing its best to bring you together, so hang tight! Good things are coming~!",
  ],
  "love-mutual": [
    "Kyaa~! This card means your relationship is about to get even deeper! The universe is totally shipping you two! Your time together is gonna feel more and more special, and you'll discover even more wonderful things about each other~!",
    "Wow, nice~! Your love fortune is through the roof! This card is the universe saying 'get even more lovey-dovey~!' Treasure your time together and even more heart-fluttering moments await~!",
    "Amazing! The stars are totally blessing your relationship~! This card means your bond is about to level up! Just being together fills the air with happiness vibes~!",
  ],
  work: [
    "Ooh! Your career fortune is INCREDIBLE! The universe says your talents are about to explode! People around you are starting to notice your skills, and opportunities are rolling in~! Go for it with confidence~!",
    "Wow~! Drawing this card? You're amazing! Great things are happening at work! Your hard work is being recognized and a chance to level up is coming! The universe is on your side, so everything's gonna work out~!",
    "Whoa, this card? It's the ULTIMATE career card! Everything you're doing right now is totally on point~! New ideas and skills are coming to you naturally, and everyone's gonna be impressed~!",
  ],
  general: [
    "Yay~! Your overall fortune is AMAZING! Sparkly energy is gathering all around you~! Everything's gonna go great, so try anything that catches your eye! The universe is cheering you on with full power~!",
    "What an incredible card! You're super lucky right now! You're riding a wave of good fortune, so trust your gut! If something feels right, it IS right! The universe said so~!",
    "Woohoo~! Your fortune is shining in rainbow colors~! It's a season of nothing but good things, so enjoy every single day! Lucky things might just pop up left and right~!",
  ],
};

export const luckyItemsEn = [
  "Rainbow accessory",
  "Pastel handkerchief",
  "Star-shaped chocolate",
  "Sparkly lip gloss",
  "Rainbow pen",
  "Your favorite music playlist",
  "Something lavender-scented",
  "Pink mug",
  "Crystal keychain",
  "Fluffy cushion",
  "Light blue hair tie",
  "Unicorn stickers",
  "Heart-shaped cookies",
  "Flower bouquet",
  "Moon motif accessory",
  "Glittery nail polish",
  "Mint tea",
  "Rainbow candy",
  "Zodiac-themed goods",
  "Pearl earrings",
];
