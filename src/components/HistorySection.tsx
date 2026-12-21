"use client";

import { HISTORY_STAGES } from "@/data/content";
import { MediaFrame } from "@/components/MediaFrame";
import { Reveal } from "@/components/motion/Reveal";

export function HistorySection() {
  return (
    <section
      id="history"
      className="relative bg-[#020202] py-24 md:py-36 px-5 sm:px-10 md:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Eyebrow */}
        <Reveal>
          <p className="text-[32px] sm:text-[40px] md:text-[48px] font-extralight tracking-[0.04em] text-ink-pure leading-[1.2]">
            北魏碑體的起源
          </p>
          <div className="mt-6 h-[1px] w-full bg-white/15" aria-hidden="true" />
        </Reveal>

        {/* Three Historical Stages — Content LEFT, Image RIGHT (matching Framer layout) */}
        <div className="mt-16 md:mt-24 space-y-24 md:space-y-32">
          {HISTORY_STAGES.map((stage, idx) => (
            <Reveal
              key={stage.id}
              delay={0.05}
              className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center"
            >
              {/* Content LEFT */}
              <div className="md:col-span-6">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  {stage.era}
                </span>
                <h2 className="mt-3 text-[26px] md:text-[34px] font-normal text-ink-pure leading-[1.28]">
                  {stage.label}
                </h2>
                <p className="mt-5 text-[16px] md:text-[18px] leading-[1.75] text-ink-body max-w-[50ch]">
                  {stage.body}
                </p>
              </div>

              {/* Image RIGHT — all 3 stages share the exact same height; tall banner scales width by ratio */}
              <div className="md:col-span-6">
                {idx === 2 ? (
                  <div className="aspect-[4/3] w-full flex items-center justify-center md:justify-end">
                    <img
                      src={stage.imageFile}
                      alt={stage.imageLabel}
                      loading="lazy"
                      className="h-full w-auto object-contain rounded-[10px]"
                    />
                  </div>
                ) : (
                  <MediaFrame
                    label={stage.imageLabel}
                    imageFile={stage.imageFile}
                    aspect="aspect-[4/3]"
                    className="w-full"
                    showCaption={false}
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Historical Timeline using the exact attached image */}
        <div className="mt-28 md:mt-40">
          <Reveal className="text-center mb-12 md:mb-16">
            <h2 className="text-[32px] md:text-[48px] font-normal text-ink-pure tracking-[-0.02em]">
              魏碑體歷史時間表
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="w-full overflow-hidden rounded-[12px]">
              <img
                src="/images/timeline.png"
                alt="魏碑體歷史時間表：從公元前、三國、300–500 魏碑成形、唐、清 1700–1940 魏碑復興"
                className="w-full h-auto object-contain"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
