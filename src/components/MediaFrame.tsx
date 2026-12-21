"use client";

import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

interface MediaFrameProps {
  label: string;
  sublabel?: string;
  imageFile: string;
  aspect?: string;
  className?: string;
  fit?: "cover" | "contain";
  lightMat?: boolean;
  objectPosition?: string;
  showCaption?: boolean;
}

export function MediaFrame({
  label,
  sublabel,
  imageFile,
  aspect = "aspect-[4/3]",
  className = "",
  fit = "cover",
  lightMat = false,
  objectPosition = "object-center",
  showCaption = false,
}: MediaFrameProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
      className={`group relative overflow-hidden rounded-[10px] ${
        lightMat ? "bg-white p-3" : "bg-[#0d0d0d]"
      } ${aspect} ${className}`}
    >
      <img
        src={imageFile}
        alt={label}
        loading="lazy"
        className={`h-full w-full ${
          fit === "contain" ? "object-contain" : "object-cover"
        } ${objectPosition} transition-transform duration-600 ease-out group-hover:scale-[1.03]`}
      />

      {showCaption && !lightMat ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-pure tracking-wide">
              {label}
            </p>
            {sublabel ? (
              <p className="text-xs text-ink-body/90 mt-0.5">{sublabel}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </motion.div>
  );
}
