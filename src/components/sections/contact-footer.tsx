"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  RotateCcw,
} from "lucide-react";
import { useIntro } from "@/context/intro-context";
import { useLanguage } from "@/context/language-context";
import { Magnetic } from "@/components/fx/magnetic";
import { SITE_META, UI_COPY } from "@/data/portfolio";

export function ContactFooter() {
  const { lang } = useLanguage();
  const { replayIntro } = useIntro();
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY.sections.contact;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-20 border-t border-white/10 bg-[#060911]/85 pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-400">
            {copy.kicker[lang]}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-slate-50 sm:text-5xl">
            {copy.title[lang]}
          </h2>

          {/* Direct Email + One-Click Copy */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${SITE_META.email}`}
              className="border-b-2 border-emerald-400/60 pb-1 text-xl font-bold tracking-[-0.02em] text-slate-50 transition-colors hover:border-emerald-300 hover:text-emerald-300 sm:text-3xl"
            >
              {SITE_META.email}
            </a>

            <Magnetic>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#0f172a] px-4 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">{copy.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copy.copy[lang]}</span>
                  </>
                )}
              </button>
            </Magnetic>
          </div>

          {/* Secondary Action Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={SITE_META.cvPath}
                download={SITE_META.cvFilename}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{UI_COPY.hero.cvCta[lang]}</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Full-Width Closing Wordmark: a light under the mouse paints it in the brand gradient */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div
            aria-hidden="true"
            data-spot="text"
            className="wordmark-spot relative select-none text-center font-sans text-[clamp(2.4rem,9.4vw,7.4rem)] leading-none font-extrabold tracking-[-0.045em]"
          >
            <span className="text-white/[0.06]">{SITE_META.brandUpper}</span>
            <span className="wordmark-spot__light">{SITE_META.brandUpper}</span>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p className="font-mono">{copy.footerNote[lang]}</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={replayIntro}
                className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-slate-400 transition-colors hover:text-amber-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{copy.replayIntro[lang]}</span>
              </button>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 font-mono text-slate-400 transition-colors hover:text-emerald-300"
              >
                <span>{copy.backToTop[lang]}</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
