import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://inscribed-hk-font.vercel.app"),
  title: "刻下 Inscribed — 香港北魏體街道字體紀錄",
  description:
    "探索香港街道招牌上的傳統北魏字體——從魏晉碑刻起源、戰後香港書法家、招牌清拆潮到民間字體搶救行動。",
  openGraph: {
    title: "刻下 Inscribed — 香港北魏體街道字體紀錄",
    description:
      "夜幕下的霓虹招牌，逢雨夜更加迷離，逢朗月更加夢幻。重新認識陪伴香港數十年的北魏字體。",
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "刻下 Inscribed — 香港北魏體街道字體紀錄",
    description:
      "夜幕下的霓虹招牌，逢雨夜更加迷離，逢朗月更加夢幻。重新認識陪伴香港數十年的北魏字體。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-HK">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@200;300;400;500;700&family=Public+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-ink-body antialiased selection:bg-accent-red/35 selection:text-white">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
