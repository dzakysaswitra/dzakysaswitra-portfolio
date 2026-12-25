"use client";

import { motion } from "motion/react";
import { RevealText } from "@/components/fx/reveal-text";
import { ScrambleText } from "@/components/fx/scramble-text";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  lead?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Kicker decodes, title words rise from a mask, the lead fades in and the
 * hairline under the header draws itself from the left.
 */
export function SectionHeader({ kicker, title, lead }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-400">
        <ScrambleText text={kicker} />
      </p>
      <div className="relative flex flex-col gap-4 pb-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-slate-50 sm:text-4xl">
          <RevealText text={title} />
        </h2>
        {lead ? (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[15px]"
          >
            {lead}
          </motion.p>
        ) : null}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-emerald-400/60 via-white/12 to-white/10"
        />
      </div>
    </div>
  );
}
