"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { HERO_CONTENT, REFERENCES } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { EASE_EDITORIAL } from "@/lib/motion";

export function ReferencesFooter() {
  return (
    <footer
      id="references"
      className="relative bg-[#0a0a0a] border-t border-white/10 pt-24 pb-16 px-5 sm:px-10 md:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-normal text-ink-pure tracking-[-0.02em]">
            參考文獻
          </h2>
        </Reveal>

        <ul className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
          {REFERENCES.map((ref, idx) => (
            <Reveal key={ref.title} delay={idx * 0.05}>
              <li>
                <motion.a
                  href={ref.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover="hover"
                  className="group relative flex items-center justify-between gap-6 py-5 text-ink-body hover:text-ink-pure transition-colors duration-250"
                >
                  <div className="min-w-0">
                    <p className="text-[15px] sm:text-[17px] leading-snug text-ink-body group-hover:text-ink-pure transition-colors">
                      {ref.title}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted tracking-wide">
                      {ref.source}
                    </p>
                  </div>

                  <motion.span
                    variants={{ hover: { x: 3, y: -3 } }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="shrink-0 text-ink-secondary group-hover:text-[#ff5a36] transition-colors"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </motion.span>
                </motion.a>
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Minimal Footer Credit */}
        <div className="mt-16 text-xs text-ink-muted">
          <p className="text-ink-secondary">
            © {new Date().getFullYear()} {HERO_CONTENT.brandZh} {HERO_CONTENT.brandEn} — 香港北魏體街道字體紀錄
          </p>
        </div>
      </div>
    </footer>
  );
}
