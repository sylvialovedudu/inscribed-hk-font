"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FEATURE_ANALYSIS, type GlyphAnalysis } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_EDITORIAL } from "@/lib/motion";

function AnnotatedGlyph({
  item,
  large = false,
  dimmed = false,
  onHoverStart,
  onHoverEnd,
}: {
  item: GlyphAnalysis;
  large?: boolean;
  dimmed?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}) {
  return (
    <motion.div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      animate={{ opacity: dimmed ? 0.45 : 1, scale: dimmed ? 0.98 : 1 }}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="group relative flex flex-col items-center cursor-default"
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-[16px] border border-white/10 bg-[#0b0b0b] p-4 ${
          large ? "w-full max-w-[440px] aspect-square" : "w-full aspect-square"
        }`}
      >
        <img
          src={item.imageFile}
          alt={`北魏字體「${item.char}」特色分析`}
          loading="lazy"
          className="h-full w-full object-contain select-none"
        />
      </div>

      {!large ? (
        <p className="mt-4 text-sm text-ink-secondary group-hover:text-ink-pure transition-colors tracking-wide text-center">
          {item.note}
        </p>
      ) : null}
    </motion.div>
  );
}

export function FeatureAnalysisSection() {
  const [hoveredChar, setHoveredChar] = useState<string | null>(null);

  return (
    <section
      id="features"
      className="relative bg-black py-24 md:py-36 px-5 sm:px-10 md:px-16 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Top split: Analysis copy + primary annotated「記」character */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-[32px] sm:text-[40px] md:text-[48px] font-normal text-ink-pure leading-[1.24] tracking-[-0.02em]">
                {FEATURE_ANALYSIS.heading}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-6">
              {FEATURE_ANALYSIS.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={0.1 + idx * 0.1}>
                  <p className="text-[16px] md:text-[18px] leading-[1.75] text-ink-body max-w-[56ch]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <Reveal delay={0.15} className="w-full flex justify-center">
              <AnnotatedGlyph item={FEATURE_ANALYSIS.primaryGlyph} large />
            </Reveal>
          </div>
        </div>

        {/* Bottom trio:「成」「麥」「文」interactive hover spotlight */}
        <div className="mt-20 md:mt-28">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10">
            {FEATURE_ANALYSIS.detailGlyphs.map((glyph, idx) => (
              <Reveal key={glyph.char} delay={idx * 0.1}>
                <AnnotatedGlyph
                  item={glyph}
                  dimmed={hoveredChar !== null && hoveredChar !== glyph.char}
                  onHoverStart={() => setHoveredChar(glyph.char)}
                  onHoverEnd={() => setHoveredChar(null)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
