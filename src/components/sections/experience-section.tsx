"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { useLanguage } from "@/context/language-context";
import { EXPERIENCES, UI_COPY } from "@/data/portfolio";

export function ExperienceSection() {
  const { lang } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 55%"],
  });
  const trackScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  const copy = UI_COPY.sections.experience;

  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          kicker={copy.kicker[lang]}
          title={copy.title[lang]}
          lead={copy.lead[lang]}
        />

        <div ref={trackRef} className="space-y-10">
          {EXPERIENCES.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-[12rem_1fr] md:gap-10"
            >
              {/* Left Monospace Period Column */}
              <div className="md:pt-1 md:text-right">
                <p className="font-mono text-xs font-semibold text-emerald-400">
                  {item.period[lang]}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 md:justify-end">
                  <MapPin className="h-3 w-3 text-slate-500" />
                  <span>{item.location}</span>
                </p>
              </div>

              {/* Right Scroll-Filled Timeline Block */}
              <div className="relative pl-7 sm:pl-9">
                {/* Base Track */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-1.5 w-px bg-white/12"
                />
                {/* Scroll-Filled Emerald Track */}
                <motion.span
                  aria-hidden="true"
                  style={{ scaleY: trackScale }}
                  className="absolute top-2 bottom-2 left-1.5 w-px origin-top bg-gradient-to-b from-emerald-400 to-amber-400"
                />
                {/* Hollow Emerald Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-emerald-400 bg-[#070b14]"
                />

                <div
                  data-spot="card"
                  className="rounded-2xl border border-white/10 bg-[#0d1526]/90 p-6 sm:p-8"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-400">
                    {item.division[lang]}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-slate-50 sm:text-2xl">
                    {item.role[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-emerald-300">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary[lang]}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/8 pt-5">
                    {item.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        />
                        <span>{bullet[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#111b2e] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
