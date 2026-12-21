export interface HistoryStage {
  id: string;
  era: string;
  label: string;
  caption: string;
  body: string;
  imageLabel: string;
  imageSublabel: string;
  accentGlyph: string;
  imageFile: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  detail: string;
  highlight?: boolean;
  position: number; // 0 to 100 along track
}

export interface GlyphAnalysis {
  char: string;
  note: string;
  imageFile: string;
  /** Circles highlighting sharp hooks / corners in normalized 100x100 viewBox */
  circles: Array<{ cx: number; cy: number; r: number }>;
}

export interface Calligrapher {
  id: string;
  name: string;
  years: string;
  signatureWork: string;
  bio: string;
  signText: string;
  signSubtext: string;
  bgColor: string;
  topOffset: number;
  imageFile: string;
}

export interface RemovalStat {
  year: string;
  count: number;
  isPeak?: boolean;
}

export interface PreservationProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string | null;
  ctaNote?: string;
  visuals: Array<{
    caption: string;
    subcaption: string;
    glyph: string;
    imageFile: string;
    tone: "dark" | "warm" | "crimson";
  }>;
}

export interface ReferenceItem {
  title: string;
  source: string;
  href: string;
}

export const HERO_CONTENT = {
  brandZh: "刻下",
  brandEn: "Inscribed",
  title: "刻下在港人中心的文字 - 北魏體",
  subtitle:
    "夜幕下的霓虹招牌，逢雨夜更加迷離，逢朗月更加夢幻。文字和視覺符號無處不在，滲透香港每個角落。",
  signLabel: "南昌押",
  imageFile: "/images/framer-03.jpg",
};

export const INTRO_PARAGRAPHS = [
  "在字裡行間，有一種書體默默地陪伴我們走過數十年。它高懸於熙攘的街頭巷尾，映照著霓虹的微光，見證著城市的變遷。",
  "筆劃稜角分明、氣勢雄渾挺拔，卻又在細節處藏著溫潤的匠心——這就是香港獨特的視覺記憶：北魏字體。",
];

export const HISTORY_STAGES: HistoryStage[] = [
  {
    id: "lishu",
    era: "魏晉南北朝以前",
    label: "隸書與碑刻傳統",
    caption: "隸書",
    body: "漢字書體在漢代臻於成熟的「隸書」，筆劃扁平舒展、蠶頭燕尾。魏晉南北朝戰亂頻繁，民間匠人於石碑刻字時，因應石質與刀法，逐漸形成更為方峻剛勁的刻字風格。",
    imageLabel: "碑刻拓片",
    imageSublabel: "漢隸至魏碑的過渡",
    accentGlyph: "隸",
    imageFile: "/images/framer-05.png",
  },
  {
    id: "weibei",
    era: "公元 300–500 年",
    label: "北魏碑體成形",
    caption: "魏碑體",
    body: "北魏時期佛教造像記、墓誌銘與摩崖石刻盛行，如《龍門二十品》、《張猛龍碑》等。刀刻取代毛筆成為造型主力，催生出方筆起收、結體緊湊、斜畫緊結的「北魏體」。",
    imageLabel: "石刻拓片",
    imageSublabel: "《龍門二十品》氣象",
    accentGlyph: "魏",
    imageFile: "/images/framer-06.png",
  },
  {
    id: "hk-revival",
    era: "1940–1970 年代",
    label: "戰後香港招牌復興",
    caption: "香港北魏體",
    body: "戰後嶺南書法家南來香港，如區建公等人將碑體書法帶入商業招牌領域。北魏體字形端莊醒目、在遠距離與霓虹燈管彎折下仍極具辨識度，成為奇華餅家、好到底麵家等老字號的標誌字體。",
    imageLabel: "老店招牌",
    imageSublabel: "街頭視覺文化的黃金時代",
    accentGlyph: "港",
    imageFile: "/images/framer-07.png",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    period: "公元前",
    title: "隸書成熟",
    detail: "漢代官方與民間碑刻基礎",
    position: 4,
  },
  {
    period: "0 公元",
    title: "書體演變",
    detail: "篆隸交融，楷書萌芽",
    position: 26,
  },
  {
    period: "300–500",
    title: "魏碑成形",
    detail: "龍門造像記、刀筆美學高峰",
    highlight: true,
    position: 50,
  },
  {
    period: "600 唐",
    title: "楷書定型",
    detail: "唐楷盛行，魏碑漸入沉寂",
    position: 72,
  },
  {
    period: "1700–1940",
    title: "魏碑復興 · 香港魏碑體",
    detail: "清代碑學興起，戰後融入香港街景",
    highlight: true,
    position: 96,
  },
];

export const FEATURE_ANALYSIS = {
  heading: "北魏字體特色分析",
  paragraphs: [
    "北魏字體講究「方筆起落、結構緊密」。字面飽滿而重心偏高，中宮收緊、外延舒展，即使印在狹小的招牌空間或彎成霓虹光管，依然清晰有力、氣勢非凡。",
    "正如香港書法家楊佳所言，北魏字體的精神在於筆劃的骨力與轉折間的棱角——既有碑刻的厚重歷史感，又帶有香港商業社會直率、明快的視覺張力。",
  ],
  quote: "筆劃稜角分明，強調長而尖的鈎鋒",
  primaryGlyph: {
    char: "記",
    note: "內白緊湊、折角方峻",
    imageFile: "/images/framer-09.png",
    circles: [
      { cx: 34, cy: 26, r: 9 },
      { cx: 68, cy: 36, r: 10 },
      { cx: 74, cy: 76, r: 12 },
    ],
  } satisfies GlyphAnalysis,
  detailGlyphs: [
    {
      char: "成",
      note: "斜鈎挺拔，出鋒銳利",
      imageFile: "/images/framer-10.png",
      circles: [
        { cx: 68, cy: 72, r: 13 },
        { cx: 32, cy: 78, r: 10 },
      ],
    },
    {
      char: "麥",
      note: "撇捺舒張，稜角鮮明",
      imageFile: "/images/framer-11.png",
      circles: [
        { cx: 26, cy: 74, r: 11 },
        { cx: 74, cy: 78, r: 12 },
      ],
    },
    {
      char: "文",
      note: "轉折剛勁，鈎鋒修長",
      imageFile: "/images/framer-12.png",
      circles: [
        { cx: 50, cy: 24, r: 10 },
        { cx: 76, cy: 80, r: 12 },
      ],
    },
  ] satisfies GlyphAnalysis[],
};

export const CALLIGRAPHERS: Calligrapher[] = [
  {
    id: "au-kin-kung",
    name: "區建公",
    years: "1887–1971",
    signatureWork: "好到底麵家 · 奇華餅家",
    bio: "嶺南書法名家，戰後移居香港並設立「建公書法學院」。區建公將北魏碑體化入商業牌匾，筆勢雄強、結構嚴謹，塑造了香港戰後數十年最經典的招牌美學典範。",
    signText: "好到底",
    signSubtext: "元朗老字號招牌",
    bgColor: "#262626",
    topOffset: 76,
    imageFile: "/images/framer-13.png",
  },
  {
    id: "cheuk-shiu-hang",
    name: "卓少衡",
    years: "1923–2005",
    signatureWork: "德記印務 · 街道招牌",
    bio: "師承嶺南書藝傳統，卓少衡深耕香港商業書法與牌匾製作，其北魏書風兼具骨力與流暢節奏，為無數本地商號與印刷字體留下深刻的城市印記。",
    signText: "德記印務",
    signSubtext: "香港傳統商號牌匾",
    bgColor: "#1e1e1e",
    topOffset: 108,
    imageFile: "/images/framer-14.png",
  },
  {
    id: "yeung-kai",
    name: "楊佳",
    years: "1936–至今",
    signatureWork: "手寫招牌工藝傳承",
    bio: "香港最後一代資深招牌書法匠人之一。數十年來堅持手寫北魏體及各式傳統書體，見證了香港從木牌、霓虹燈到壓克力招牌的時代更迭。",
    signText: "華藝招牌",
    signSubtext: "手寫匠心工藝",
    bgColor: "#161616",
    topOffset: 140,
    imageFile: "/images/framer-15.png",
  },
];

export const DEMOLITION_SEGMENTS: Array<{ text: string; accent?: boolean }> = [
  { text: "香港的招牌正面對拆除潮。" },
  { text: "回溯至 2010 年，港府因部分老舊招牌年久失修、" },
  { text: "造成行人安全問題而推出" },
  { text: "「招牌監管制度」", accent: true },
  { text: "，" },
  { text: "其後大型招牌若未通過政府「檢核計畫」審查，" },
  { text: "便會被視為違例建築。" },
  { text: "此後，每年港府都發出" },
  { text: "數千張招牌清拆令", accent: true },
  { text: "。" },
];

/**
 * NOTE: Replace with exact per-year counts from your original chart graphic
 * when finalizing production data. Total ≈ 18,000+ across 2018–2023.
 */
export const REMOVAL_STATS: RemovalStat[] = [
  { year: "2018", count: 2150 },
  { year: "2019", count: 2480 },
  { year: "2020", count: 2920 },
  { year: "2021", count: 3860, isPeak: true },
  { year: "2022", count: 4120, isPeak: true },
  { year: "2023", count: 2890 },
];

export const PRESERVATION_PROJECTS: PreservationProject[] = [
  {
    id: "chan-chun-yan",
    title: "香港新銳設計師陳濬人",
    subtitle: "《香港北魏真書》字體開發計畫",
    description:
      "平面設計師陳濬人（Adonian Chan）多年來田野調查並臨摹香港街道上的北魏招牌，致力於系統化整理「香港北魏體」的筆劃規律，推出數碼字型《北魏真書》，讓傳統街頭美學得以在當代設計中重生。",
    ctaLabel: "香港北魏真書 誠品",
    ctaHref: "https://www.eslite.com/product/1001136382723381",
    visuals: [
      {
        caption: "設計師陳濬人",
        subcaption: "採集香港各區老字號牌匾",
        glyph: "真",
        imageFile: "/images/framer-17.png",
        tone: "dark",
      },
      {
        caption: "《香港北魏真書》",
        subcaption: "香港北魏書法與字體設計研究",
        glyph: "書",
        imageFile: "/images/framer-18.png",
        tone: "warm",
      },
      {
        caption: "北魏真書字樣",
        subcaption: "字體結構與筆劃展示",
        glyph: "永",
        imageFile: "/images/framer-19.png",
        tone: "dark",
      },
      {
        caption: "當代設計應用",
        subcaption: "北魏真書體跨界視覺實踐",
        glyph: "體",
        imageFile: "/images/framer-20.png",
        tone: "dark",
      },
    ],
  },
  {
    id: "street-sign-hk",
    title: "街招",
    subtitle: "保育與保育教育團體",
    description:
      "「街招 StreetsignHK」由建築師創立，致力於保育、紀錄並重新演繹香港消失中的街道招牌。他們透過搶救被清拆的老店招牌、舉辦展覽與導賞團，讓市民重新看見招牌背後的工藝價值。",
    ctaLabel: "街招 Instagram",
    ctaHref: "https://www.instagram.com/streetsignhk/",
    visuals: [
      {
        caption: "街招創辦人紀錄",
        subcaption: "守護城市集體視覺記憶",
        glyph: "街",
        imageFile: "/images/framer-21.png",
        tone: "dark",
      },
      {
        caption: "搶救保存招牌",
        subcaption: "新豐記、海安咖啡室等修復保存",
        glyph: "招",
        imageFile: "/images/framer-22.png",
        tone: "crimson",
      },
    ],
  },
  {
    id: "neon-darkness",
    title: "霓虹黯色",
    subtitle: "香港街道視覺文化紀錄",
    description:
      "學者郭斯恆透過《霓虹黯色》及《字型城市——香港造字匠》等著作，詳盡記錄香港霓虹招牌的歷史、製作工序與造字匠人故事，為正在褪色的街道視覺文化留下珍貴的文獻檔案。",
    ctaLabel: "霓虹黯色 誠品",
    ctaHref: "https://www.eslite.com/product/1001136382715671",
    visuals: [
      {
        caption: "《霓虹黯色》專書",
        subcaption: "香港街道視覺文化記錄",
        glyph: "霓",
        imageFile: "/images/framer-23.png",
        tone: "crimson",
      },
      {
        caption: "內頁結構圖檔",
        subcaption: "霓虹招牌製作工序解構",
        glyph: "虹",
        imageFile: "/images/framer-24.png",
        tone: "dark",
      },
    ],
  },
];

export const CLOSING_GALLERY = [
  {
    signText: "鹿鳴春",
    subtitle: "經典霓虹光管與北魏體張力",
    imageFile: "/images/framer-25.png",
    featured: true,
  },
  {
    signText: "合德行",
    subtitle: "街角傳統商號牌匾",
    imageFile: "/images/framer-26.png",
    featured: false,
  },
  {
    signText: "有記合臘味家",
    subtitle: "深水埗老字號視覺印記",
    imageFile: "/images/framer-27.png",
    featured: false,
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    title: "用字體留住消逝的街景記憶",
    source: "報導者 The Reporter",
    href: "https://www.twreporter.org/",
  },
  {
    title: "墨跡｜構築香港的書法家",
    source: "Inkbrush City",
    href: "https://www.inkbrushcity.com/",
  },
  {
    title: "嘖嘖｜北魏真書體｜源於城市，取自傳承，一款新時代的字體",
    source: "zeczec",
    href: "https://www.zeczec.com/",
  },
  {
    title: "Art-mate | 街招",
    source: "Art-mate",
    href: "https://www.art-mate.net/",
  },
  {
    title: "北魏體 - 維基百科",
    source: "Wikipedia",
    href: "https://zh.wikipedia.org/wiki/%E5%8C%97%E9%AD%8F%E9%AB%94",
  },
  {
    title: "郭斯恆（2020）。《字型城市——香港造字匠》。香港：三聯書店",
    source: "誠品線上",
    href: "https://www.eslite.com/",
  },
  {
    title: "郭斯恆（2018）。《霓虹黯色: 香港街道視覺文化記錄》。香港：三聯書店",
    source: "誠品線上",
    href: "https://www.eslite.com/product/1001136382715671",
  },
];
