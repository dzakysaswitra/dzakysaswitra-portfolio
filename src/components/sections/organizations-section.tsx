"use client";

import { motion } from "motion/react";
import { SectionHeader } from "@/components/section-header";
import { useLanguage } from "@/context/language-context";
import {
  COMMITTEES,
  ORGANIZATION_TREES,
  UI_COPY,
} from "@/data/portfolio";

export function OrganizationsSection() {
  const { lang } = useLanguage();
  const copy = UI_COPY.sections.organizations;

  return (
    <section
      id="organizations"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          kicker={copy.kicker[lang]}
          title={copy.title[lang]}
          lead={copy.lead[lang]}
        />

        {/* Promotion-Tree Organization Card (BIOSS UNDIP) */}
        <div className="space-y-6">
          {ORGANIZATION_TREES.map((org) => (
            <motion.div
              key={org.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              data-spot="card"
              className="rounded-2xl border border-white/10 bg-[#0d1526]/90 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 md:grid-cols-[15rem_1fr]">
                {/* Left Organization Identity */}
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                    {org.overallPeriod[lang]}
                  </p>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-slate-50">
                    {org.shortName}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {org.name}
                  </p>
                  <p className="pt-1 font-mono text-[11px] text-slate-500">
                    {org.location}
                  </p>
                </div>

                {/* Right Promotion Tree */}
                <div className="space-y-6">
                  {org.roles.map((role, idx) => (
                    <div
                      key={role.title.en}
                      className={
                        idx > 0
                          ? "relative border-l border-white/14 pl-6 before:absolute before:top-3 before:left-0 before:h-3 before:w-4 before:rounded-bl-md before:border-b before:border-l before:border-white/25"
                          : "relative border-l-2 border-emerald-400/70 pl-6"
                      }
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-base font-bold text-slate-50 sm:text-lg">
                          {role.title[lang]}
                        </h4>
                        {role.current ? (
                          <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                            {copy.currentBadge[lang]}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-0.5 font-mono text-xs text-slate-400">
                        {role.period[lang]}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {role.bullets.map((b, bIdx) => (
                          <li
                            key={bIdx}
                            className="text-sm leading-relaxed text-slate-300"
                          >
                            — {b[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Committees & Community 2-Column Editorial List */}
        <div className="mt-14">
          <h3 className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {copy.committeesTitle[lang]}
          </h3>

          <div className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
            {COMMITTEES.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
                className="flex flex-col justify-between border-b border-white/10 py-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-base font-bold text-slate-100">
                      {item.name}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      {item.period[lang]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-emerald-300/90">
                    {item.role[lang]}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.summary[lang]}
                  </p>
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  {item.domain[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
