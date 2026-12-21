"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { REMOVAL_STATS } from "@/data/content";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";

export function RemovalBarChart() {
  const [activeYear, setActiveYear] = useState<string | null>(null);
  const maxCount = Math.max(...REMOVAL_STATS.map((s) => s.count));

  return (
    <div className="w-full max-w-[760px] mx-auto pt-10">
      <div className="grid grid-cols-6 gap-3 sm:gap-5 md:gap-7 items-end h-[280px] sm:h-[320px] border-b border-white/20 pb-0 px-2">
        {REMOVAL_STATS.map((stat, idx) => {
          const heightPct = Math.round((stat.count / maxCount) * 100);
          const isHovered = activeYear === stat.year;

          return (
            <div
              key={stat.year}
              onMouseEnter={() => setActiveYear(stat.year)}
              onMouseLeave={() => setActiveYear(null)}
              className="relative flex flex-col items-center justify-end h-full group cursor-pointer"
            >
              {/* Value Tooltip / Label */}
              <motion.span
                animate={{
                  opacity: isHovered || stat.isPeak ? 1 : 0.6,
                  y: isHovered ? -4 : 0,
                }}
                transition={{ duration: 0.25 }}
                className={`mb-2.5 text-[11px] sm:text-xs font-medium tabular-nums ${
                  stat.isPeak || isHovered ? "text-ink-pure" : "text-ink-secondary"
                }`}
              >
                {stat.count.toLocaleString()}
              </motion.span>

              {/* Animated Bar */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                style={{ height: `${heightPct}%` }}
                className={`w-full max-w-[68px] origin-bottom rounded-t-[8px] transition-colors duration-250 ${
                  stat.isPeak
                    ? "bg-gradient-to-t from-[#ff4b53] to-[#ff7145] shadow-[0_0_24px_rgba(255,75,83,0.3)]"
                    : "bg-white/20 group-hover:bg-white/40"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Year Axis Labels */}
      <div className="grid grid-cols-6 gap-3 sm:gap-5 md:gap-7 px-2 mt-4">
        {REMOVAL_STATS.map((stat) => (
          <div key={stat.year} className="text-center">
            <span
              className={`text-xs sm:text-sm tabular-nums ${
                stat.isPeak ? "text-accent font-semibold" : "text-ink-secondary"
              }`}
            >
              {stat.year}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-ink-muted">
        * 註：年度數字為示意比例（總計逾 1.8 萬塊），可於 <code className="text-ink-secondary">src/data/content.ts</code> 替換為原始圖表精確數據。
      </p>
    </div>
  );
}
