"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TIMELINE_MILESTONES } from "@/data/content";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";

export function TimelineDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 45%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="w-full pt-8 pb-4">
      {/* Desktop Horizontal Animated SVG Timeline */}
      <div className="hidden md:block relative">
        <div className="relative h-6 w-full flex items-center">
          {/* Base dim track */}
          <div className="absolute inset-x-0 h-[2px] bg-white/15 rounded-full" />
          {/* Scroll-drawn vermilion progress line */}
          <motion.div
            style={{ scaleX: lineScale }}
            className="absolute inset-x-0 h-[2px] origin-left bg-gradient-to-r from-white/70 via-[#ff4b53] to-[#ff5a36] rounded-full will-change-transform"
          />

          {/* Milestone Nodes */}
          {TIMELINE_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.period}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: idx * 0.12,
                ease: EASE_EDITORIAL,
              }}
              style={{ left: `${item.position}%` }}
              className="absolute -translate-x-1/2 flex items-center justify-center"
            >
              {item.highlight ? (
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 1.85, 1], opacity: [0.65, 0, 0.65] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.4,
                    }}
                    className="absolute inline-flex h-full w-full rounded-full bg-[#ff4b53]"
                  />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-[#ff5a36] ring-4 ring-black" />
                </span>
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-ink-primary ring-4 ring-black" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Milestone Labels */}
        <div className="mt-8 grid grid-cols-5 gap-4">
          {TIMELINE_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.65,
                delay: 0.1 + idx * 0.1,
                ease: EASE_EDITORIAL,
              }}
              className={`${idx === 0 ? "text-left" : idx === 4 ? "text-right" : "text-center"}`}
            >
              <p
                className={`text-xs font-medium tracking-[0.1em] uppercase ${
                  item.highlight ? "text-accent" : "text-ink-muted"
                }`}
              >
                {item.period}
              </p>
              <p className="mt-2 font-display text-[17px] leading-snug text-ink-pure">
                {item.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Vertical Timeline */}
      <div className="md:hidden relative pl-8 space-y-9">
        <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-white/15" />
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.1, ease: EASE_EDITORIAL }}
          className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-white/60 via-[#ff4b53] to-[#ff5a36]"
        />

        {TIMELINE_MILESTONES.map((item, idx) => (
          <motion.div
            key={item.period}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_EDITORIAL }}
            className="relative"
          >
            <span
              className={`absolute -left-[30px] top-1.5 h-3 w-3 rounded-full ring-4 ring-black ${
                item.highlight ? "bg-[#ff5a36]" : "bg-ink-primary"
              }`}
            />
            <p className={`text-xs font-medium tracking-wider ${item.highlight ? "text-accent" : "text-ink-muted"}`}>
              {item.period}
            </p>
            <h3 className="mt-1 text-lg text-ink-pure">{item.title}</h3>
            <p className="mt-1 text-sm text-ink-secondary leading-relaxed">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
