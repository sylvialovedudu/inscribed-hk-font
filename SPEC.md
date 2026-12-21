# 刻下 Inscribed — Rebuild & Motion Specification

> **Source Framer site:** https://sylvialeung.framer.website/font_website  
> **Goal:** Rebuild *刻下 Inscribed* (an editorial storytelling site introducing Hong Kong's traditional Northern Wei / 北魏體 street signage) as a clean, version-controlled Next.js codebase deployed on **Vercel** via **GitHub**, fixing all body color/contrast defects and elevating every Framer Motion animation to be the visual highlight of the experience.

---

## 1. Confirmed Decisions Summary

| Area | Decision |
| --- | --- |
| **Color Direction** | Keep the dark neon-sign aesthetic (`#000000` / `#0A0A0A` ground) and fix every low-contrast slate/grey text token to high-contrast light ink (`#FFFFFF` / `#F5F5F0` headings, `#D4D4D8` / `#B8B8BE` body, `#FF5A36` / `#FF4B53` vermilion accent). |
| **Motion Scope** | Reproduce every existing Framer animation **and** elevate them with scroll-linked scale/depth on stacking calligrapher cards, progressive word/line opacity reveal on the demolition statement, animated SVG timeline & bar chart, animated red-orange annotation circles, and crisp hover transitions. |
| **Typography** | Load Traditional Chinese Google Fonts (`Noto Serif TC` + `Noto Sans TC`) paired with `Libre Caslon Text` + `Public Sans` via `next/font/google` for consistent CJK rendering across all devices. |
| **Assets & Data Viz** | Host existing photography locally in `/public/images/` and rebuild the timeline diagram and 2018–2023 removal bar chart as animated React/SVG components with Framer Motion. |
| **Tech Stack** | Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion (`framer-motion` / `motion`). |
| **Scope & Fixes** | Keep the focused 9-section single-page story; fix the unlinked `香港北魏真書 誠品` button, set `<html lang="zh-HK">`, use semantic HTML landmarks, add a subtle scroll progress indicator, and include a clean footer credit. |

---

## 2. Root-Cause Color Audit & Fix Table

### Why the Framer Site Has Body Color Issues
On the live Framer site, `html body` sets `background: #000000` (and `--token-31b1190a...: #000`), while Framer's default text style presets still resolve to **light-mode dark slate/grey tokens**:
- Heading preset (`h1` / `h2`): `#1f2937` (nearly invisible on `#000000`)
- Body preset (`p`): `#4b5563` (very low contrast on `#000000`, `#292929`, `#212121`, `#171616`, and `#2a2a2a` pill buttons)
- Mid-paragraph span override in Section 5 (`--extracted-1sp2osd`): `#404040` on `#000000`
- Only selected headings manually overrode `--framer-text-color` to `#ffffff`.

### Section-by-Section Defects & Replacements

| Section | Live Framer Defect | Rebuild Fix |
| --- | --- | --- |
| **Hero** | Subtitle uses `#4b5563` over a dark photo corner | `#D4D4D8` over a bottom gradient scrim (`from-black/85 via-black/40 to-transparent`) |
| **1. Intro (`Main`)** | Sticky box body copy is `#4b5563` on `#000000` | `#E4E4E7` on `rgba(10, 10, 10, 0.88)` with subtle `backdrop-blur-md` & hairline border |
| **2. History & Timeline** | Body & captions (`隸書`, `魏碑體`) `#4b5563`; `魏碑體歷史時間表` `#1f2937` on `#000000` | Headings `#FFFFFF` / `#F5F5F0`; body `#D4D4D8`; captions `#B8B8BE`; timeline labels `#E4E4E7` with `#FF4B53` milestone nodes |
| **3. Feature Analysis** | `<h1>` `#1f2937`; body & caption `#4b5563` on `#000000` | `<h1>` `#F5F5F0`; body `#D4D4D8`; caption `#E4E4E7`; annotation circles `#FF5A36` |
| **4. Calligraphers (`Work`)** | Descriptions `#4b5563` on `#292929`, `#212121`, `#171616` | Card titles `#FFFFFF`, years `#A1A1AA`, body `#D4D4D8` across cards (`#262626` → `#1E1E1E` → `#161616`) with `1px solid rgba(255,255,255,0.08)` top edge highlight |
| **5. Demolition Statement** | Mixed `#1f2937` and `#404040` on `#000000` (severe) | Single unified scroll-revealed text: inactive words `rgba(245,245,240,0.22)` → active revealed words `#FFFFFF` |
| **6. Removal Stats (`data`)** | `<h1>` `#1f2937` on `#000000` | `<h1>` `#F5F5F0`; peak highlight text `#FF5A36`; chart labels `#D4D4D8` / peak years `#FFFFFF` |
| **7. Preservation (`hk work`)** | Intro, descriptions, & pill button labels `#4b5563` on `#000000` / `#2a2a2a` | Titles `#FFFFFF`, intro & body `#D4D4D8`, pill button text `#F5F5F0` on `#262626` (hover `#FF4B53` border + `#303030` fill); wrap white-bg book image softly or frame with subtle dark mat |
| **8. Closing (`Frame 62`)** | `<h1>` `#1f2937`; body `#4b5563` on `#000000` | `<h1>` `#F5F5F0`; body `#D4D4D8` |
| **9. References (`Frame 75`)** | Bg resolved to `#000` instead of `#fff` fallback; `<h1>` `#1f2937`, links `#4b5563` next to white `↗` icons | Bg `#0A0A0A` with `border-t border-white/10`; `<h1>` `#F5F5F0`; links `#D4D4D8` hovering to `#FFFFFF` with subtle `#FF5A36` arrow shift |

---

## 3. Design System Tokens

### Color Palette (`globals.css` / Tailwind v4 `@theme`)

```css
:root {
  /* Surfaces */
  --bg-canvas: #000000;
  --bg-elevated: #0a0a0a;
  --bg-card-1: #262626;
  --bg-card-2: #1e1e1e;
  --bg-card-3: #161616;
  --bg-button: #262626;
  --bg-button-hover: #333333;

  /* Borders */
  --border-subtle: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.24);

  /* Ink (WCAG AA/AAA verified against #000000 and dark cards) */
  --text-primary: #f5f5f0;   /* ~19:1 on #000 */
  --text-pure: #ffffff;      /* 21:1 on #000 */
  --text-body: #d4d4d8;      /* ~14:1 on #000, ~10:1 on #262626 */
  --text-secondary: #b8b8be; /* ~10.4:1 on #000 */
  --text-muted: #a1a1aa;     /* ~8.1:1 on #000 */

  /* Accent (Neon Sign Vermilion) */
  --accent-vermilion: #ff5a36;
  --accent-red: #ff4b53;
  --accent-soft: rgba(255, 75, 83, 0.16);
}
```

### Typography (`next/font/google`)

| Role | Fonts | Desktop | Tablet | Mobile | Weight / Line Height / Tracking |
| --- | --- | --- | --- | --- | --- |
| **Display / H1** | `Libre Caslon Text` + `Noto Serif TC` | `48px` (`3rem`) | `40px` | `32px` | `400–500` / `1.3` / `-0.02em` |
| **Section Eyebrow / Thin Title** | `Noto Sans TC` + `Public Sans` | `48px` (`北魏碑體的起源`) | `36px` | `28px` | `200–300` / `1.2` / `0.02em` |
| **H2 (Project Titles)** | `Libre Caslon Text` + `Noto Serif TC` | `32px` | `24px` | `20px` | `400–500` / `1.2` / `-0.02em` |
| **H3 / Calligrapher Years** | `Public Sans` + `Noto Sans TC` | `20px` | `18px` | `16px` | `400` / `1.3` / `0.02em` |
| **Body (`p`)** | `Public Sans` + `Noto Sans TC` | `18px` | `16px` | `15px` | `400` / `1.6` / `0.01em` |
| **Meta / Button / Captions** | `Public Sans` + `Noto Sans TC` | `14px–16px` | `14px` | `13px–14px` | `500` / `1.4` / `0.02em` |

### Layout & Spacing
- Max reading width for centered prose: `720px`; section container max-width: `1240px`.
- Horizontal padding: `100px` desktop (`>= 1280px`), `48px` tablet (`768px–1279px`), `20px` mobile (`< 768px`).
- Vertical section padding: `120px–160px` desktop, `80px–96px` mobile.
- Border radii: Calligrapher cards `32px–40px`, photos `10px–12px`, pill buttons `9999px`.

---

## 4. Accessibility & Semantic HTML Fixes

- `<html lang="zh-HK">` with proper `<title>` (`刻下 Inscribed — 香港北魏體街道字體紀錄`) and Open Graph metadata.
- Semantic landmarks: `<header>`, `<main>`, `<section id="...">`, `<article>` (for each calligrapher and preservation initiative), `<footer>`.
- Fix heading hierarchy: single `<h1>` in the Hero; all major section titles use `<h2>`, card/project titles use `<h3>`.
- Wrap the app in `<MotionConfig reducedMotion="user">` so users with OS reduced-motion preferences get gentle opacity transitions without heavy vertical travel or scaling.
- Fix the **unlinked CTA button** (`香港北魏真書 誠品`): wire up the real Eslite product URL before production launch (add a `TODO` flag in `src/data/content.ts` if not yet supplied; disable/omit broken empty `<a>` in the meantime).
- Visible `:focus-visible` ring using `--accent-vermilion` on all buttons and reference links.

---

## 5. Section-by-Section Architecture & Framer Motion Spec

### Global Motion Primitives (`src/lib/motion.ts`)
- **Primary easing:** `[0.22, 1, 0.36, 1]` (crisp editorial deceleration, no bouncy overshoot).
- **Default viewport rule:** `viewport={{ once: true, amount: 0.2 }}` so elements animate reliably on desktop & mobile without getting stuck hidden.
- **Scroll progress bar:** Fixed `2px` bar at the very top (`top-0 left-0 right-0 z-50`), driven by `useScroll()` + `useSpring(scrollYProgress, { stiffness: 180, damping: 28 })`, color `#FF4B53` → `#FF5A36`.

---

### Header (`<header>`)
- Centered minimal brand mark: `刻下 Inscribed`.
- Fixed or absolute over Hero, transitioning smoothly on scroll (`bg-black/70 backdrop-blur-md border-b border-white/10`) once `scrollY > 80`.

### Section 0 — Hero (`100svh`)
- **Content:** Full-bleed dark photograph of「南昌押」neon pawnshop sign. Bottom-left lockup: `<h1>` `刻下在港人中心的文字 - 北魏體` and subtitle `夜幕下的霓虹招牌，逢雨夜更加迷離，逢朗月更加夢幻 文字和視覺符號無處不在，滲透香港每個角落`.
- **Visual fix:** Bottom gradient overlay scrim ensuring high contrast behind `#D4D4D8` subtitle.
- **Motion (Original + Elevated):**
  - Title & subtitle entrance: staggered fade + rise (`opacity: 0 → 1`, `y: 28 → 0`, duration `0.85s`, delay `0.15s` / `0.3s`).
  - Background image: subtle mount settle (`scale: 1.06 → 1.0`, duration `1.4s`) plus gentle scroll parallax (`useScroll` + `useTransform` translating `y: 0% → 12%` as hero exits viewport).
  - Subtle scroll-down cue indicator at bottom center with gentle vertical pulse.

### Section 1 — Sticky Intro (`#intro`)
- **Content:** Vintage B&W Hong Kong street photo behind a focused floating dark text card: `在字裡行間，有一種書體默默地陪伴我們走過數十年…——這就是北魏字體。`
- **Motion (Original + Elevated):**
  - Outer track `~260vh–300vh` (replaces empty `opacity: 0` spacer divs cleanly).
  - Background image pinned `sticky top-0 h-screen` with scroll-linked subtle scale (`1.0 → 1.08`) and darkening scrim (`opacity: 0.35 → 0.65`) so the copy gains focus as you scroll.
  - Text card slides into view cleanly with `opacity` + `y` mapped smoothly across scroll progress.

### Section 2 — History & Animated Timeline (`#history`)
- **Content:** `北魏碑體的起源`, 3 historical stage blocks (Wei-Jin/Northern-Southern Dynasties & `隸書` rubbing; Northern Wei stele carving `魏碑體` & rubbing; Post-war HK revival / 區建公 & 奇華/好到底 signage), and `魏碑體歷史時間表` (`公元前` → `0 公元` → `300–500 魏碑成形` → `600 唐` → `1700–1940 魏碑復興 / 香港魏碑體`).
- **Motion (Original + Elevated):**
  - Staggered `whileInView` reveals on the 3 stage blocks (alternating image + text).
  - **Animated SVG Timeline:** Main horizontal/vertical track line draws itself via `pathLength` driven by `useScroll` + `useTransform` (or `whileInView` on mobile), while milestone dots pop in sequentially (`scale: 0 → 1`) with `#FF4B53` ring pulse on `300–500 魏碑成形` and `1700–1940 香港魏碑體`.

### Section 3 — Typography Feature Analysis (`#features`)
- **Content:** `北魏字體特色分析` heading, two-paragraph analysis (including 楊佳 quote), annotated「記」character, and 3 calligraphic cut-out characters (`成`, `麥`, `文`) with caption `筆劃稜角分明，強調長而尖的鈎鋒`.
- **Motion (Original + Elevated):**
  - Heading & paragraphs enter with staggered `whileInView`.
  - **Animated Annotation Callouts:** Red-orange (`#FF5A36`) SVG circles around key strokes draw their circumference (`pathLength: 0 → 1`) in sequence right after each character enters (`staggerChildren: 0.18`).
  - Subtle hover focus on `成`, `麥`, `文`: hovered character elevates (`scale: 1.04`) and brightens its stroke annotation ring while siblings gently dim to `opacity: 0.7`.

### Section 4 — Calligrapher Stacking Deck (`#calligraphers`)
- **Content:** Three sticky full-width cards (`#262626`, `#1e1e1e`, `#161616`, `border-radius: 32px–40px`), bio left + signage photo right:
  1. `區建公（1887–1971）` — 好到底麵家 photo
  2. `卓少衡（1923–2005）` — 德記印務 photo
  3. `楊佳（1936–至今）` — workshop/sign photo
- **Motion (Original + Elevated):**
  - Sticky stacked deck (`top: 72px`, `104px`, `136px` on desktop; normal flowing stack on mobile for readability).
  - **Scroll-linked depth effect:** Track section `scrollYProgress` with `useScroll` + `useTransform` so as Card 2 rises over Card 1, Card 1 smoothly scales down (`1 → 0.94`) and dims slightly (`brightness: 1 → 0.72`). Same for Card 2 when Card 3 arrives. Preserves the signature `perspective(1200px)` feel cleanly.

### Section 5 — Demolition Wave Statement (`#demolition`)
- **Content:** Sticky full-width statement: `香港的招牌正面對拆除潮，回溯至2010年港府因部分老舊招牌年久失修、造成行人安全問題而推出「招牌監管制度」…每年港府都發出千張招牌清拆令。`
- **Motion (Original + Elevated):**
  - Outer container `~220vh` with pinned `sticky top-[22vh]` text block (replaces invisible `opacity: 0` spacer bars).
  - **Progressive Word/Segment Reveal:** Split statement into segments/tokens; each token transitions from `rgba(245, 245, 240, 0.18)` to `#FFFFFF` mapped strictly to `scrollYProgress` via `useTransform`. Key policy phrase (`「招牌監管制度」`, `千張招牌清拆令`) shifts smoothly to `#FF5A36` when revealed.

### Section 6 — Removal Statistics & Animated Bar Chart (`#stats`)
- **Content:** `近6年港府拆除或修葺招牌超過 1.8萬塊，疫情期間創高峰` + interactive `2018–2023` bar chart.
- **Motion (Original + Elevated):**
  - Animated counter ticks up `0 → 1.8萬` smoothly on entering view (`useMotionValue` + `animate`).
  - **Animated SVG/Div Bar Chart:** Bars grow upward from baseline (`scaleY: 0 → 1`, `origin-bottom`, staggered `0.08s` per year). Peak years (`2021`, `2022`) render in `--accent-red` (`#FF4B53`) with hover tooltip displaying exact figure & year.

### Section 7 — Preservation Initiatives (`#preservation`)
- **Content:** `觸目所及瞬息萬變` / `一群人走上褪色街頭「搶救」招牌字體`, intro paragraph, and 3 spotlight rows separated by crisp `1px`–`2px` dividers (`border-white/20`):
  1. `香港新銳設計師陳濬人` + `香港北魏真書 誠品` pill button *(verify/add missing URL)* + 2-image collage
  2. `街招` + `街招 Instagram` pill button (`https://www.instagram.com/streetsignhk/`) + 2-image collage
  3. `霓虹黯色` + `霓虹黯色 誠品` pill button (`https://www.eslite.com/product/1001136382715671`) + 2-image collage
- **Motion (Original + Elevated):**
  - Horizontal divider lines draw outward (`scaleX: 0 → 1`, `origin-left`).
  - Text & 2-image collages reveal with staggered `whileInView`; photos have gentle hover scale (`1.03`) inside `overflow-hidden` rounded frames.
  - **Fixed Pill CTA Buttons:** `#F5F5F0` text on `#262626`, crisp hover transition shifting background to `#333333`, border to `#FF5A36`, and nudging the `→` arrow `x: 4px`.

### Section 8 — Closing Call to Action (`#closing`)
- **Content:** `我們可以做什麼？`, closing paragraph, and 3-photo street sign collage (full-width「鹿鳴春」above 2-column「合德行」&「有記合臘味家」).
- **Motion:** Heading & paragraph `whileInView` reveal; staggered photo entrance with subtle hover zoom and scroll-linked parallax drift on the bottom 2-column pair.

### Section 9 — References & Footer (`#references`, `<footer>`)
- **Content:** `參考文獻` + 7 external reference links with `↗` icon + minimal footer copyright / credit line (`© 刻下 Inscribed — 香港北魏體街道字體紀錄`).
- **Motion:** Staggered list item reveal; hover turns text `#FFFFFF`, draws a subtle bottom hairline (`scaleX: 0 → 1`), and shifts `↗` diagonally (`x: 3, y: -3`, color `#FF5A36`).

---

## 6. Asset & Data Plan

1. **Photography checklist (save to `public/images/`):**
   - `hero-nam-cheong-pawn.jpg` (南昌押 neon sign)
   - `intro-vintage-hk.jpg` (vintage B&W HK street)
   - `history-lishu.jpg`, `history-weibei.jpg`, `history-hk-revival.jpg`
   - `char-kei.png`, `char-sing.png`, `char-mak.png`, `char-man.png` (transparent cut-out white calligraphic glyphs)
   - `calligrapher-au-kin-kung.jpg`, `calligrapher-cheuk-shiu-hang.jpg`, `calligrapher-yeung-kai.jpg`
   - `preservation-chan-1.jpg`, `preservation-chan-2.jpg`
   - `preservation-streetsign-1.jpg`, `preservation-streetsign-2.jpg`
   - `preservation-neon-1.jpg`, `preservation-neon-2.jpg`
   - `closing-luk-ming-chun.jpg`, `closing-hop-tak-hong.jpg`, `closing-yau-kee-hop.jpg`
2. **Vector data visualizations (React + SVG + Framer Motion):**
   - `TimelineDiagram.tsx`: replaces static timeline image (`公元前` → `1940+`).
   - `RemovalBarChart.tsx`: replaces static `2018–2023` bar chart image (verify exact per-year counts from the original chart image during implementation).
3. **Structured copy (`src/data/content.ts`):**
   - Store all Chinese text, historical stages, calligrapher bios, bar chart data, preservation initiatives, and the 7 references in one typed data module for easy editing.

---

## 7. Proposed Project Structure

```text
font-website/
├── public/
│   └── images/                 # Local HK signage photos & glyph cut-outs
├── src/
│   ├── app/
│   │   ├── layout.tsx          # lang="zh-HK", fonts, metadata, MotionConfig
│   │   ├── globals.css         # Dark neon-sign tokens, Tailwind v4 config
│   │   └── page.tsx            # Single-page editorial flow
│   ├── components/
│   │   ├── motion/
│   │   │   ├── ScrollProgress.tsx
│   │   │   ├── Reveal.tsx
│   │   │   └── WordReveal.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── IntroSection.tsx
│   │   ├── HistorySection.tsx
│   │   ├── TimelineDiagram.tsx
│   │   ├── FeatureAnalysisSection.tsx
│   │   ├── CalligrapherDeck.tsx
│   │   ├── DemolitionStatement.tsx
│   │   ├── RemovalStatsSection.tsx
│   │   ├── RemovalBarChart.tsx
│   │   ├── PreservationSection.tsx
│   │   ├── ClosingSection.tsx
│   │   ├── ReferencesFooter.tsx
│   │   └── PillButton.tsx
│   ├── data/
│   │   └── content.ts
│   └── lib/
│       └── motion.ts           # Shared easing, viewport, and variant tokens
├── SPEC.md
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## 8. GitHub & Vercel Deployment Workflow

1. **Initialize Git & repo:** `git init`, commit scaffold & assets on `main`, push to a new GitHub repository.
2. **Connect Vercel:** Import the GitHub repo in Vercel (Next.js auto-detected, zero extra config needed).
3. **Branches & Previews:** Feature/motion tweaks happen on PR branches with automatic Vercel Preview URLs; merging to `main` deploys to production.
4. **Verification Checklist before Launch:**
   - [ ] Contrast check: every heading, paragraph, button label, and reference link passes WCAG AA (`>= 4.5:1` for body, `>= 3:1` for large display).
   - [ ] Unlinked `香港北魏真書 誠品` button updated with verified URL.
   - [ ] All Framer Motion animations verified at `1440×900`, `768×1024`, and `390×844`.
   - [ ] `prefers-reduced-motion: reduce` respected cleanly.
   - [ ] `next build` and TypeScript checks pass with zero errors.
   - [ ] Open Graph preview image & `<title>` verified.
