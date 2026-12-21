"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CLOSING_GALLERY } from "@/data/content";
import { MediaFrame } from "@/components/MediaFrame";
import { Reveal } from "@/components/motion/Reveal";

export function ClosingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftDrift = useTransform(scrollYProgress, [0, 1], [12, -12]);
  const rightDrift = useTransform(scrollYProgress, [0, 1], [-8, 14]);

  const [featured, second, third] = CLOSING_GALLERY;

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative bg-black py-24 md:py-36 px-5 sm:px-10 md:px-16 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal className="max-w-[760px]">
          <h2 className="text-[32px] sm:text-[42px] md:text-[50px] font-normal text-ink-pure leading-[1.24] tracking-[-0.02em]">
            我們可以做什麼？
          </h2>
          <p className="mt-6 text-[16px] md:text-[18px] leading-[1.78] text-ink-body">
            每一次抬頭欣賞霓虹招牌、每一次記錄街頭老店字樣、每一次支持本地字體設計與保育出版，都是延續香港北魏體生命力的方式。當城市不斷更新，文字與故事仍能在我們眼中與記憶中發光。
          </p>
        </Reveal>

        {/* 3-photo neon sign collage matching original Framer natural proportions */}
        <div className="mt-14 md:mt-20 space-y-6 md:space-y-8">
          <Reveal>
            <MediaFrame
              label={featured.signText}
              imageFile={featured.imageFile}
              aspect="aspect-[2894/1106]"
              fit="cover"
              showCaption={false}
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <motion.div style={{ y: leftDrift }} className="will-change-transform">
              <MediaFrame
                label={second.signText}
                imageFile={second.imageFile}
                aspect="aspect-[1134/1070]"
                fit="cover"
                showCaption={false}
              />
            </motion.div>

            <motion.div style={{ y: rightDrift }} className="will-change-transform">
              <MediaFrame
                label={third.signText}
                imageFile={third.imageFile}
                aspect="aspect-[1134/1070]"
                fit="cover"
                showCaption={false}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
