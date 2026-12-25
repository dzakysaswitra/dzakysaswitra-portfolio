"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CountUp } from "@/components/fx/count-up";
import { useLanguage } from "@/context/language-context";
import { HERO_HIGHLIGHTS, UI_COPY } from "@/data/portfolio";

/**
 * Three equal highlight cards at the top of the content sheet. Every card
 * shows the same parts in the same order (tag, number, what it counts,
 * title, one line of context, link), so they read at a glance.
 *
 * Each card is a 5-row subgrid of the parent grid, so a title that wraps to
 * two lines pushes the matching row in all three cards, and every part
 * starts on the same line across the row.
 */
export function FieldSignalsSection() {
  const { lang } = useLanguage();

  return (
    <section aria-labelledby="highlights-title" className="relative z-10 pt-14 sm:pt-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2
          id="highlights-title"
          className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400"
        >
          {UI_COPY.hero.switcherLabel[lang]}
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={item.href}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              data-spot="card"
              className="group row-span-5 grid grid-rows-subgrid gap-y-0 rounded-2xl border border-white/10 bg-[#0d1526]/90 p-6 transition-colors hover:border-emerald-400/35"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-400">
                {item.tag[lang]}
              </span>

              <span className="mt-4 flex flex-col">
                <span className="font-mono text-3xl font-bold tabular-nums text-emerald-300 sm:text-[2rem]">
                  <CountUp value={item.value[lang]} locale={lang} />
                </span>
                <span className="mt-1 text-xs text-slate-400">{item.valueLabel[lang]}</span>
              </span>

              <h3 className="mt-5 text-base font-semibold leading-snug text-slate-50">
                {item.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.note[lang]}</p>

              <span className="inline-flex items-center gap-1.5 self-end pt-5 font-mono text-[11px] font-medium text-emerald-300">
                <span>{UI_COPY.hero.jumpToEvidence[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
