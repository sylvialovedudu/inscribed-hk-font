import type { Transition, Variants } from "framer-motion";

/** Crisp editorial deceleration curve — zero bouncy overshoot */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_SMOOTH: Transition = {
  duration: 0.75,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_FAST: Transition = {
  duration: 0.28,
  ease: EASE_EDITORIAL,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2 as const,
};

export const VIEWPORT_TIGHT = {
  once: true,
  amount: 0.12 as const,
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_SMOOTH,
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_EDITORIAL },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

export const lineDrawVariants: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.9, ease: EASE_EDITORIAL },
  },
};
