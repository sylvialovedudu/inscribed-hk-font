"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { RemovalBarChart } from "@/components/RemovalBarChart";

export function RemovalStatsSection() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(counterRef, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState("0.0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, 1.8, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (val) => {
        setDisplayValue(val.toFixed(1));
      },
    });
    return () => controls.stop();
  }, [inView]);

  return (
    <section
      id="stats"
      className="relative bg-black py-24 md:py-36 px-5 sm:px-10 md:px-16 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1000px]">
        <Reveal className="text-center">
          <h2 className="text-[26px] sm:text-[34px] md:text-[42px] font-normal text-ink-pure leading-[1.4] tracking-[-0.02em]">
            <span className="block">
              近 6 年港府拆除或修葺招牌超過{" "}
              <span className="whitespace-nowrap">
                <span
                  ref={counterRef}
                  className="text-accent tabular-nums font-medium"
                >
                  {displayValue}萬
                </span>
                塊，
              </span>
            </span>
            <span className="block mt-1">疫情期間創高峰</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-secondary">
            2021 至 2022 年為近年清拆與修葺數量最高峰
          </p>
        </Reveal>

        <div className="mt-10">
          <RemovalBarChart />
        </div>
      </div>
    </section>
  );
}
