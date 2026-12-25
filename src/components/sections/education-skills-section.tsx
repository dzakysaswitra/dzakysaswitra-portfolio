"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { CountUp } from "@/components/fx/count-up";
import { useLanguage } from "@/context/language-context";
import { useProjectModal } from "@/context/project-modal-context";
import { EDUCATION, SKILL_GROUPS, UI_COPY } from "@/data/portfolio";

export function EducationSkillsSection() {
  const { lang } = useLanguage();
  const { openProject } = useProjectModal();
  const eduCopy = UI_COPY.sections.education;
  const skillCopy = UI_COPY.sections.skills;

  return (
    <>
      {/* Education Section */}
      <section
        id="education"
        className="relative z-10 scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            kicker={eduCopy.kicker[lang]}
            title={eduCopy.title[lang]}
            lead={eduCopy.lead[lang]}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION.map((item, idx) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                data-spot="card"
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1526]/90 p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
                    <span className="text-emerald-400">{item.period[lang]}</span>
                    <span>{item.scoreLabel[lang]}</span>
                  </div>

                  {/* Oversized Tabular Academic Score */}
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums text-slate-50 sm:text-6xl">
                      <CountUp value={item.score} duration={1.6} />
                    </span>
                    <span className="font-mono text-lg text-slate-500">
                      {item.scoreMax}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-50">
                    {item.institution}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-emerald-300/90">
                    {item.degree[lang]}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                  {item.highlights.map((h, hIdx) => (
                    <li
                      key={hIdx}
                      className="text-sm leading-relaxed text-slate-400"
                    >
                      — {h[lang]}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence-Linked Skills Section */}
      <section
        id="skills"
        className="relative z-10 scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            kicker={skillCopy.kicker[lang]}
            title={skillCopy.title[lang]}
            lead={skillCopy.lead[lang]}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, gIdx) => (
              <motion.div
                key={group.title.en}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: gIdx * 0.08 }}
                data-spot="card"
                className="rounded-2xl border border-white/10 bg-[#0d1526]/80 p-6"
              >
                <h3 className="border-b border-white/10 pb-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  {group.title[lang]}
                </h3>

                <dl className="mt-4 divide-y divide-white/8">
                  {group.items.map((skill) => {
                    const isExternal = Boolean(
                      skill.evidenceHref?.startsWith("http"),
                    );
                    return (
                      <div key={skill.name} className="py-3.5 first:pt-1 last:pb-0">
                        <dt className="text-sm font-semibold text-slate-100">
                          {skill.name}
                        </dt>
                        <dd className="mt-1">
                          {skill.evidenceProjectId ? (
                            <button
                              type="button"
                              onClick={() => openProject(skill.evidenceProjectId!)}
                              className="group/ev inline-flex cursor-pointer items-start gap-1 text-left font-mono text-xs leading-relaxed text-slate-400 transition-colors hover:text-emerald-300"
                            >
                              <span className="underline decoration-white/15 underline-offset-4 transition-colors group-hover/ev:decoration-emerald-400/60">
                                {skill.evidence[lang]}
                              </span>
                              <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400/70 transition-transform group-hover/ev:translate-x-0.5 group-hover/ev:-translate-y-0.5 group-hover/ev:text-emerald-300" />
                            </button>
                          ) : skill.evidenceHref ? (
                            <a
                              href={skill.evidenceHref}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="group/ev inline-flex items-start gap-1 font-mono text-xs leading-relaxed text-slate-400 transition-colors hover:text-emerald-300"
                            >
                              <span className="underline decoration-white/15 underline-offset-4 transition-colors group-hover/ev:decoration-emerald-400/60">
                                {skill.evidence[lang]}
                              </span>
                              <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400/70 transition-transform group-hover/ev:translate-x-0.5 group-hover/ev:-translate-y-0.5 group-hover/ev:text-emerald-300" />
                            </a>
                          ) : (
                            <span className="font-mono text-xs leading-relaxed text-slate-400">
                              {skill.evidence[lang]}
                            </span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
