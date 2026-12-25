"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, Github, Layers, Lock } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { CountUp } from "@/components/fx/count-up";
import { useTilt } from "@/components/fx/use-tilt";
import { useLanguage } from "@/context/language-context";
import { useProjectModal } from "@/context/project-modal-context";
import {
  PROJECTS,
  UI_COPY,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "all",
  "dashboards",
  "credit-ml",
  "policy-health",
];

/** Clean cover plate with gentle 3D tilt and monochrome "Open" disc cursor. */
function ProjectCover({
  onOpen,
  label,
  cursorLabel,
  children,
}: {
  onOpen: () => void;
  label: string;
  cursorLabel: string;
  children: ReactNode;
}) {
  const tilt = useTilt(3.5);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={label}
      data-cursor="view"
      data-cursor-label={cursorLabel}
      style={tilt.style}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#070b14] text-left will-change-transform"
    >
      {children}
    </motion.button>
  );
}

/**
 * Minimalist, restrained monochrome layout specifically for the Works /
 * "Models & live dashboards" showcase so each dashboard screenshot leads
 * without competing UI color noise or nested metric cards.
 */
export function ProjectsSection() {
  const { lang } = useLanguage();
  const { openProject } = useProjectModal();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const copy = UI_COPY.sections.projects;
  const filtered =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const countFor = (cat: ProjectCategory) =>
    cat === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(cat)).length;

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          kicker={copy.kicker[lang]}
          title={copy.title[lang]}
          lead={copy.lead[lang]}
        />

        {/* Minimalist Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-9 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "relative inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[13px]",
                  isActive
                    ? "text-slate-950"
                    : "border border-white/[0.09] bg-transparent text-slate-400 hover:border-white/25 hover:text-slate-100",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-white"
                  />
                ) : null}
                <span>{copy.filters[cat][lang]}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    isActive ? "text-slate-600" : "text-slate-500",
                  )}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Minimalist Alternating Project Stack */}
        <div className="space-y-6 sm:space-y-8">
          {filtered.map((project, index) => {
            const mediaRight = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-spot="card-quiet"
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b101d]/95 p-6 transition-colors hover:border-white/[0.18] sm:p-7"
              >
                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Plate */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      mediaRight ? "lg:order-2" : "lg:order-1",
                    )}
                  >
                    <ProjectCover
                      onOpen={() => openProject(project)}
                      label={`${copy.readCaseStudy[lang]}: ${project.title}`}
                      cursorLabel={lang === "en" ? "Open" : "Buka"}
                    >
                      <img
                        src={project.coverImage}
                        alt={`${project.title} — ${project.subtitle[lang]}`}
                        loading="lazy"
                        className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#070b14]/85 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm transition-colors group-hover:border-white/25 group-hover:text-white">
                        <Layers className="h-3 w-3" />
                        <span>
                          {project.gallery.length}{" "}
                          {lang === "en" ? "visuals" : "visual"}
                        </span>
                      </span>
                    </ProjectCover>
                  </div>

                  {/* Clean Monochrome Narrative & Actions */}
                  <div
                    className={cn(
                      "flex flex-col lg:col-span-6",
                      mediaRight ? "lg:order-1" : "lg:order-2",
                    )}
                  >
                    {/* Metadata & Understated Monochrome Tag */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-slate-400">
                        <span className="text-slate-200">{project.year}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span>{project.event[lang]}</span>
                      </p>

                      {project.badge ? (
                        <span className="inline-flex items-center rounded-md border border-white/[0.14] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-200">
                          {project.badge[lang]}
                        </span>
                      ) : null}
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-slate-50 sm:text-[1.65rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-400">
                      {project.subtitle[lang]}
                    </p>

                    {/* Summary */}
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                      {project.summary[lang]}
                    </p>

                    {/* Clean Inline Metrics Strip (hairline rules, no nested boxes) */}
                    <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-3.5">
                      {project.metrics.map((metric, idx) => (
                        <div key={idx}>
                          <dt className="font-mono text-sm font-semibold tabular-nums text-slate-100 sm:text-[15px]">
                            <CountUp value={metric.value} />
                          </dt>
                          <dd className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {metric.label[lang]}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Quiet Neutral Method Chips */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.methods.map((method) => (
                        <span
                          key={method}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-400"
                        >
                          {method}
                        </span>
                      ))}
                    </div>

                    {/* Clean Action Row */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-slate-200"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>{copy.readCaseStudy[lang]}</span>
                      </button>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.15] bg-transparent px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/35 hover:text-white"
                        >
                          <span>
                            {project.liveLabel
                              ? project.liveLabel[lang]
                              : copy.openLive[lang]}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      ) : null}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-transparent px-3.5 text-xs font-medium text-slate-400 transition-colors hover:border-white/25 hover:text-slate-100"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {project.repoLabel
                              ? project.repoLabel[lang]
                              : copy.viewCode[lang]}
                          </span>
                        </a>
                      ) : project.repoStatus ? (
                        <span className="inline-flex items-center gap-1.5 px-1 font-mono text-[11px] text-slate-400">
                          <Lock className="h-3 w-3 text-slate-500" />
                          <span>{project.repoStatus[lang]}</span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
