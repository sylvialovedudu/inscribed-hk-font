"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface PillButtonProps {
  label: string;
  href: string | null;
  note?: string;
}

export function PillButton({ label, href, note }: PillButtonProps) {
  if (!href) {
    return (
      <div className="inline-flex flex-col items-start gap-1.5">
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-3 rounded-full bg-[#262626] border border-white/15 px-7 py-3.5 text-[15px] font-medium text-ink-primary/70 cursor-not-allowed select-none"
        >
          <span>{label}</span>
          <ArrowRight className="h-4 w-4 text-ink-secondary" />
        </span>
        {note ? (
          <span className="text-xs text-ink-muted pl-2">{note}</span>
        ) : null}
      </div>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center gap-3 rounded-full bg-[#262626] hover:bg-[#333333] border border-white/15 hover:border-[#ff5a36] px-7 py-3.5 text-[15px] font-medium text-ink-primary transition-colors duration-250"
    >
      <span>{label}</span>
      <motion.span
        variants={{ hover: { x: 4 } }}
        transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
        className="inline-flex text-ink-pure"
      >
        <ArrowRight className="h-4 w-4" />
      </motion.span>
    </motion.a>
  );
}
