"use client";

import { motion } from "framer-motion";
import { PRESERVATION_PROJECTS } from "@/data/content";
import { MediaFrame } from "@/components/MediaFrame";
import { PillButton } from "@/components/PillButton";
import { Reveal } from "@/components/motion/Reveal";
import { lineDrawVariants, VIEWPORT_ONCE } from "@/lib/motion";

export function PreservationSection() {
  return (
    <section
      id="preservation"
      className="relative bg-black py-24 md:py-36 px-5 sm:px-10 md:px-16 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal>
          <h2 className="text-[32px] sm:text-[42px] md:text-[52px] font-normal text-ink-pure leading-[1.22] tracking-[-0.02em]">
            觸目所及瞬息萬變
            <br />
            一群人走上褪色街頭「搶救」招牌字體
          </h2>
          <p className="mt-6 text-[16px] md:text-[18px] leading-[1.7] text-ink-body max-w-[56ch]">
            2020 年至今，不少設計師、建築師與學者透過字型數碼化、實體招牌保育與文化研究，為香港留住北魏體的街頭記憶。以下是數位推動者與計畫：
          </p>
        </Reveal>

        {/* Three Stacked Project Spotlights */}
        <div className="mt-20 md:mt-24 space-y-24">
          {PRESERVATION_PROJECTS.map((project) => (
            <article key={project.id}>
              {/* Animated horizontal divider line */}
              <motion.div
                variants={lineDrawVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="h-[2px] w-full bg-white/20 origin-left mb-12 md:mb-14"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <Reveal className="lg:col-span-7">
                  <h3 className="text-[28px] sm:text-[34px] md:text-[38px] font-normal text-ink-pure leading-[1.22]">
                    {project.title}
                  </h3>
                  <p className="mt-5 text-[16px] md:text-[18px] leading-[1.75] text-ink-body max-w-[54ch]">
                    {project.description}
                  </p>
                </Reveal>

                <Reveal
                  delay={0.12}
                  className="lg:col-span-5 flex lg:justify-end pt-2"
                >
                  <PillButton
                    label={project.ctaLabel}
                    href={project.ctaHref}
                    note={project.ctaNote}
                  />
                </Reveal>
              </div>

              {/* Uncropped image layouts matching the original Framer site */}
              {project.id === "chan-chun-yan" ? (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* Top row: portrait (dark bg) + book (clean white mat, full ratio) */}
                  <Reveal delay={0.06}>
                    <MediaFrame
                      label={project.visuals[0].caption}
                      imageFile={project.visuals[0].imageFile}
                      aspect="aspect-[310/275]"
                      fit="contain"
                      objectPosition="object-center"
                      showCaption={false}
                      className="bg-[#0e0e0e]"
                    />
                  </Reveal>
                  <Reveal delay={0.12}>
                    <MediaFrame
                      label={project.visuals[1].caption}
                      imageFile={project.visuals[1].imageFile}
                      aspect="aspect-[310/275]"
                      fit="contain"
                      lightMat
                      showCaption={false}
                    />
                  </Reveal>
                  {/* Bottom row: full uncropped type specimen + application collage */}
                  <Reveal delay={0.16}>
                    <MediaFrame
                      label={project.visuals[2].caption}
                      imageFile={project.visuals[2].imageFile}
                      aspect="aspect-[1200/1062]"
                      fit="contain"
                      showCaption={false}
                      className="bg-black"
                    />
                  </Reveal>
                  <Reveal delay={0.22}>
                    <MediaFrame
                      label={project.visuals[3].caption}
                      imageFile={project.visuals[3].imageFile}
                      aspect="aspect-[1200/1062]"
                      fit="contain"
                      showCaption={false}
                      className="bg-black"
                    />
                  </Reveal>
                </div>
              ) : project.id === "street-sign-hk" ? (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <Reveal delay={0.08} className="md:col-span-5">
                    <MediaFrame
                      label={project.visuals[0].caption}
                      imageFile={project.visuals[0].imageFile}
                      aspect="aspect-[436/581]"
                      fit="cover"
                      objectPosition="object-top"
                      showCaption={false}
                      className="h-full"
                    />
                  </Reveal>
                  <Reveal delay={0.14} className="md:col-span-7">
                    <MediaFrame
                      label={project.visuals[1].caption}
                      imageFile={project.visuals[1].imageFile}
                      aspect="aspect-[1080/722]"
                      fit="cover"
                      showCaption={false}
                      className="h-full"
                    />
                  </Reveal>
                </div>
              ) : (
                <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  <Reveal delay={0.08} className="md:col-span-5">
                    <MediaFrame
                      label={project.visuals[0].caption}
                      imageFile={project.visuals[0].imageFile}
                      aspect="aspect-[2140/1896]"
                      fit="contain"
                      showCaption={false}
                      className="bg-black h-full"
                    />
                  </Reveal>
                  <Reveal delay={0.14} className="md:col-span-7">
                    <MediaFrame
                      label={project.visuals[1].caption}
                      imageFile={project.visuals[1].imageFile}
                      aspect="aspect-[2820/1880]"
                      fit="contain"
                      showCaption={false}
                      className="bg-black h-full"
                    />
                  </Reveal>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
