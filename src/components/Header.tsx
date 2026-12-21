"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { HERO_CONTENT } from "@/data/content";
import { EASE_EDITORIAL } from "@/lib/motion";

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 64);

    if (latest <= 80) {
      setHidden(false);
    } else if (latest > previous && latest - previous > 2) {
      setHidden(true);
    } else if (latest < previous && previous - latest > 2) {
      setHidden(false);
    }
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{
        opacity: hidden ? 0 : 1,
        y: hidden ? "-100%" : 0,
      }}
      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-center py-5 px-6 transition-colors duration-300 ${
        scrolled
          ? "bg-black/75 backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      } ${hidden ? "pointer-events-none" : "pointer-events-auto"}`}
    >
      <a
        href="#top"
        className="group flex items-baseline gap-2.5 text-ink-pure transition-opacity hover:opacity-85"
      >
        <span className="font-sans text-[17px] tracking-[0.1em] font-medium">
          {HERO_CONTENT.brandZh}
        </span>
        <span className="font-sans text-[14px] tracking-[0.04em] font-normal text-ink-secondary group-hover:text-accent transition-colors">
          {HERO_CONTENT.brandEn}
        </span>
      </a>
    </motion.header>
  );
}
