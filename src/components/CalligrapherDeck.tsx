"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { CALLIGRAPHERS, type Calligrapher } from "@/data/content";
import { MediaFrame } from "@/components/MediaFrame";

function CalligrapherCard({
  item,
  index,
  total,
  progress,
}: {
  item: Calligrapher;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const start = index * 0.28;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const filterBrightness = useTransform(
    progress,
    [start, 1],
    ["brightness(1)", `brightness(${1 - (total - 1 - index) * 0.14})`]
  );

  return (
    <div
      className="md:sticky md:top-0 flex items-start md:items-center justify-center md:min-h-[82vh] mb-8 md:mb-0"
      style={{
        paddingTop: `${index * 24}px`,
      }}
    >
      <motion.article
        style={{
          scale,
          filter: filterBrightness,
          backgroundColor: item.bgColor,
          maxWidth: `${1160 + index * 24}px`,
        }}
        className="w-full md:min-h-[620px] lg:min-h-[680px] flex flex-col justify-between gap-8 md:gap-10 rounded-[28px] md:rounded-[40px] border border-white/10 p-8 sm:p-10 md:p-14 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] will-change-transform origin-top"
      >
        {/* Top: Text */}
        <div className="w-full flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-12">
          <div className="shrink-0">
            <h3 className="font-sans text-[32px] sm:text-[40px] md:text-[46px] font-normal text-ink-pure leading-[1.15] tracking-[-0.01em]">
              {item.name}
            </h3>
            <p className="mt-2 text-lg md:text-xl text-ink-muted tracking-[0.06em]">
              （{item.years}）
            </p>
          </div>

          <div className="max-w-[58ch]">
            <p className="text-[16px] md:text-[18px] leading-[1.75] text-ink-body">
              {item.bio}
            </p>
          </div>
        </div>

        {/* Bottom: Full-width signage image */}
        <div className="w-full">
          <MediaFrame
            label={item.signSubtext}
            sublabel={item.signatureWork}
            imageFile={item.imageFile}
            aspect="aspect-[16/9] md:aspect-[21/9]"
            objectPosition={index === 1 ? "object-top" : "object-center"}
          />
        </div>
      </motion.article>
    </div>
  );
}

export function CalligrapherDeck() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="calligraphers"
      ref={sectionRef}
      className="relative bg-black py-20 md:py-28 px-5 sm:px-8 md:px-12 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 md:mb-6">
          <h2 className="text-[30px] sm:text-[38px] md:text-[44px] font-normal text-ink-pure">
            塑造香港街景的書法名家
          </h2>
        </div>

        <div className="relative">
          {CALLIGRAPHERS.map((item, idx) => (
            <CalligrapherCard
              key={item.id}
              item={item}
              index={idx}
              total={CALLIGRAPHERS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
