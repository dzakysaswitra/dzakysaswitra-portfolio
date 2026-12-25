"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Github,
  Link2,
  Lock,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { UI_COPY, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { lang } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);
  const [viewMode, setViewMode] = useState<"visuals" | "live">("visuals");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveImage(0);
    setViewMode("visuals");
    setIframeLoaded(false);
    setLinkCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Lets the background field pause while the blurred backdrop covers it.
    root.dataset.modalOpen = "1";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;

        if (e.shiftKey) {
          if (current === first || !dialogRef.current.contains(current)) {
            e.preventDefault();
            last.focus();
          }
        } else if (current === last || !dialogRef.current.contains(current)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      delete root.dataset.modalOpen;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const handleCopyShareLink = async () => {
    if (!project) return;
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}?project=${project.id}#projects`;
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      setLinkCopied(false);
    }
  };

  const modalCopy = UI_COPY.sections.projects.modal;

  // Rendered into <body> so no transformed or clipped ancestor can trap the fixed overlay.
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070e]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#0d1526] shadow-2xl"
          >
            {/* Modal Top Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0b1120] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
                  <span className="text-emerald-400">{project.year}</span>
                  <span>·</span>
                  <span>{project.event[lang]}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-1 text-xl font-bold tracking-[-0.025em] text-slate-50 sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  {project.subtitle[lang]}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={modalCopy.close[lang]}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7">
              {/* Visual Gallery & Optional Interactive Live Embed */}
              <div className="mb-7">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    {modalCopy.visuals[lang]}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.embedUrl ? (
                      <div
                        role="tablist"
                        aria-label="Preview mode"
                        className="inline-flex items-center rounded-full border border-white/12 bg-[#0b1120] p-0.5 font-mono text-[11px]"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={viewMode === "visuals"}
                          onClick={() => setViewMode("visuals")}
                          className={cn(
                            "cursor-pointer rounded-full px-2.5 py-0.5 transition-colors",
                            viewMode === "visuals"
                              ? "bg-white/14 font-semibold text-slate-50"
                              : "text-slate-400 hover:text-slate-100",
                          )}
                        >
                          {modalCopy.visualsTab[lang]}
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={viewMode === "live"}
                          onClick={() => setViewMode("live")}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-0.5 transition-colors",
                            viewMode === "live"
                              ? "bg-emerald-500 font-semibold text-slate-950"
                              : "text-emerald-300/90 hover:text-emerald-200",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              viewMode === "live"
                                ? "bg-slate-950"
                                : "bg-emerald-400",
                            )}
                          />
                          <span>{modalCopy.liveTab[lang]}</span>
                        </button>
                      </div>
                    ) : null}

                    {viewMode === "visuals" && project.gallery.length > 1 ? (
                      <div className="flex gap-1.5">
                        {project.gallery.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveImage(idx)}
                            className={cn(
                              "cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors",
                              idx === activeImage
                                ? "bg-emerald-500 font-semibold text-slate-950"
                                : "border border-white/12 text-slate-400 hover:text-slate-100",
                            )}
                          >
                            {idx + 1} / {project.gallery.length}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

                {viewMode === "live" && project.embedUrl ? (
                  <div className="relative overflow-hidden rounded-xl border border-emerald-400/25 bg-[#070b14]">
                    {!iframeLoaded ? (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#070b14]/90 font-mono text-xs text-slate-400">
                        {modalCopy.liveLoading[lang]}
                      </div>
                    ) : null}
                    <iframe
                      src={project.embedUrl}
                      title={`${project.title} live interactive preview`}
                      loading="lazy"
                      onLoad={() => setIframeLoaded(true)}
                      className="h-[460px] w-full border-0 bg-[#070b14]"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />
                  </div>
                ) : (
                  <>
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070b14]">
                      <img
                        src={
                          project.gallery[activeImage]?.src ?? project.coverImage
                        }
                        alt={
                          project.gallery[activeImage]?.caption[lang] ??
                          project.title
                        }
                        className="max-h-[420px] w-full object-contain p-2"
                      />
                    </div>
                    {project.gallery[activeImage] ? (
                      <p className="mt-2 font-mono text-xs text-slate-400">
                        {project.gallery[activeImage].caption[lang]}
                      </p>
                    ) : null}
                  </>
                )}
              </div>

              {/* Metric Strip */}
              <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/8 bg-[#10192d] px-4 py-3.5"
                  >
                    <div className="font-mono text-xl font-bold tabular-nums text-emerald-300">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <div className="mb-7">
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
                  {modalCopy.problem[lang]}
                </h4>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {project.caseStudy.problem[lang]}
                </p>
              </div>

              {/* Methodology Pipeline */}
              <div className="mb-7">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  {modalCopy.pipeline[lang]}
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.caseStudy.pipeline.map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-xl border border-white/8 bg-[#10192d]/80 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-emerald-400">
                          {stage.step}
                        </span>
                        <h5 className="text-sm font-semibold text-slate-100">
                          {stage.title[lang]}
                        </h5>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                        {stage.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Impact */}
              <div className="mb-6">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  {modalCopy.impact[lang]}
                </h4>
                <ul className="space-y-2.5">
                  {project.caseStudy.impact.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Analytical Takeaway */}
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{modalCopy.takeaway[lang]}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {project.caseStudy.takeaway[lang]}
                </p>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1120] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <span>
                      {project.liveLabel
                        ? project.liveLabel[lang]
                        : UI_COPY.sections.projects.openLive[lang]}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>
                      {project.repoLabel
                        ? project.repoLabel[lang]
                        : UI_COPY.sections.projects.viewCode[lang]}
                    </span>
                  </a>
                ) : project.repoStatus ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.02] px-3.5 py-2 font-mono text-[11px] text-slate-400">
                    <Lock className="h-3 w-3 text-amber-400/80" />
                    <span>{project.repoStatus[lang]}</span>
                  </span>
                ) : null}

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  {linkCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">
                        {modalCopy.linkCopied[lang]}
                      </span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-3.5 w-3.5" />
                      <span>{modalCopy.shareLink[lang]}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-mono text-xs text-slate-400 transition-colors hover:text-slate-100"
              >
                ESC · {modalCopy.close[lang]}
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
