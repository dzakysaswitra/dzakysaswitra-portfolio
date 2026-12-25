"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";

/**
 * The content panel that rises over the hero: it starts narrower with rounded
 * top corners and flattens to full width as its top edge reaches the top of
 * the viewport. Its dark veil stays light and unblurred so the live stochastic
 * constellation field remains sharp and visible between sections and along the
 * page margins while text contrast stays high.
 */
export function ContentSheet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const k = useTransform(scrollYProgress, [0, 0.3, 0.66, 1], [1, 0.45, 0.1, 0]);
  const clipPath = useMotionTemplate`inset(0px calc(var(--sheet-inset) * ${k}) 0px calc(var(--sheet-inset) * ${k}) round calc(var(--sheet-radius) * ${k}) calc(var(--sheet-radius) * ${k}) 0px 0px)`;

  return (
    <motion.div
      ref={ref}
      style={{ clipPath }}
      className="content-sheet relative z-10 bg-[#070b14]/[0.36] [--sheet-inset:3%] [--sheet-radius:28px] sm:[--sheet-inset:6%] sm:[--sheet-radius:40px] lg:[--sheet-inset:9%] lg:[--sheet-radius:48px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />
      {children}
    </motion.div>
  );
}
