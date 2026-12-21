"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";

const INTRO_TEXT =
  "在字裡行間，有一種書體默默地陪伴我們走過數十年。它線條粗獷，結構緊湊，既古老又現代，像是街頭的碑文，穩重而不失氣勢——這就是北魏字體。";

export function IntroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Discrete stage state: 1.avif → 2.avif → 3.avif (stays locked on 3.avif at bottom)
  const [stage, setStage] = useState<1 | 2 | 3>(1);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.56) {
      setStage(3);
    } else if (latest >= 0.24) {
      setStage(2);
    } else {
      setStage(1);
    }
  });

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative h-[300vh] bg-black"
    >
      {/* Sticky full-viewport stage transitioning: 1.avif → 2.avif → 3.avif */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-start bg-black">
        <img
          src="/images/1.avif"
          alt="懷舊香港街道 1"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />

        <img
          src="/images/2.avif"
          alt="懷舊香港街道 2"
          style={{ opacity: stage >= 2 ? 1 : 0 }}
          className="absolute inset-0 z-10 h-full w-full object-cover object-center transition-opacity duration-500 ease-out will-change-[opacity]"
        />

        <img
          src="/images/3.avif"
          alt="懷舊香港街道 3"
          style={{ opacity: stage >= 3 ? 1 : 0 }}
          className="absolute inset-0 z-20 h-full w-full object-cover object-center transition-opacity duration-500 ease-out will-change-[opacity]"
        />

        {/* Left-aligned narrative card */}
        <div className="relative z-30 ml-5 mr-5 sm:ml-10 md:ml-16 lg:ml-24 max-w-[460px] bg-black/90 px-7 py-6 md:px-8 md:py-7 shadow-2xl">
          <p className="text-[15px] md:text-[17px] leading-[1.82] text-ink-primary">
            {INTRO_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
