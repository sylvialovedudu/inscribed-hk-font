"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { HERO_CONTENT } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.75], [0, -32]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-black flex flex-col justify-end"
    >
      {/* Full-bleed real「南昌押」neon sign photograph with mount settle + scroll parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE_EDITORIAL }}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={HERO_CONTENT.imageFile}
          alt="南昌押霓虹招牌"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle dark vignette for balanced contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/75" />
      </motion.div>

      {/* Bottom gradient scrim ensuring WCAG AA/AAA readability for title & subtitle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black via-black/70 to-transparent"
      />

      {/* Hero text lockup */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-10 md:px-16 pb-20 md:pb-24 pt-32"
      >
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_EDITORIAL }}
          className="max-w-[18ch] text-[34px] sm:text-[42px] md:text-[52px] lg:text-[60px] font-normal leading-[1.22] tracking-[-0.02em] text-ink-pure"
        >
          {HERO_CONTENT.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: EASE_EDITORIAL }}
          className="mt-6 max-w-[540px] text-[15px] sm:text-[17px] md:text-[18px] leading-[1.68] text-ink-body"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>
      </motion.div>

      {/* Subtle scroll-down cue */}
      <motion.a
        href="#intro"
        aria-label="向下瀏覽"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-ink-secondary hover:text-ink-pure transition-colors"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
