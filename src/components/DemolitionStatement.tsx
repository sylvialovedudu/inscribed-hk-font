"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { DEMOLITION_SEGMENTS } from "@/data/content";

function RevealSegment({
  text,
  accent,
  range,
  progress,
}: {
  text: string;
  accent?: boolean;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`transition-colors ${accent ? "text-[#ff5a36]" : "text-ink-pure"}`}
    >
      {text}
    </motion.span>
  );
}

export function DemolitionStatement() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const totalChars = DEMOLITION_SEGMENTS.reduce((sum, s) => sum + s.text.length, 0);
  let cursor = 0;

  return (
    <section
      id="demolition"
      ref={containerRef}
      className="relative h-[210vh] md:h-[240vh] bg-black border-t border-white/10"
    >
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-5 sm:px-10 md:px-16">
        <div className="mx-auto max-w-[1080px]">
          <h2 className="font-sans text-[26px] sm:text-[36px] md:text-[46px] lg:text-[52px] font-normal leading-[1.48] tracking-[-0.01em]">
            {DEMOLITION_SEGMENTS.map((segment, idx) => {
              const start = (cursor / totalChars) * 0.85;
              cursor += segment.text.length;
              const end = Math.min(1, (cursor / totalChars) * 0.85 + 0.08);
              return (
                <RevealSegment
                  key={idx}
                  text={segment.text}
                  accent={segment.accent}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
