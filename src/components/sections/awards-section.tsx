"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Award, BadgeCheck, Eye, GraduationCap, X } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { useLanguage } from "@/context/language-context";
import {
  AWARD_GROUPS,
  CREDENTIALS,
  UI_COPY,
  type CredentialItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function AwardsSection() {
  const { lang } = useLanguage();
  const [activeCert, setActiveCert] = useState<CredentialItem | null>(null);
  const [mounted, setMounted] = useState(false);
  const copy = UI_COPY.sections.awards;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeCert) return;
    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.dataset.modalOpen = "1";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      delete root.dataset.modalOpen;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert]);

  return (
    <section
      id="awards"
      className="relative z-10 scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          kicker={copy.kicker[lang]}
          title={copy.title[lang]}
          lead={copy.lead[lang]}
        />

        {/* Year-Grouped Editorial Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          data-spot="card"
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]/90"
        >
          {AWARD_GROUPS.map((group, gIdx) => (
            <div
              key={group.year}
              className={cn(
                "grid grid-cols-1 md:grid-cols-[6.5rem_1fr]",
                gIdx > 0 && "border-t border-dashed border-white/16",
              )}
            >
              {/* Year Anchor Column */}
              <div className="border-b border-white/8 px-6 py-4 md:border-r md:border-b-0 md:py-6">
                <span className="font-mono text-base font-bold tabular-nums text-emerald-400">
                  {group.year}
                </span>
              </div>

              {/* Entries */}
              <div className="divide-y divide-white/8">
                {group.items.map((item) => (
                  <div
                    key={item.title.en}
                    className={cn(
                      "flex flex-col justify-between gap-2 px-6 py-4 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:py-5",
                      item.highlight &&
                        "bg-amber-500/[0.06] hover:bg-amber-500/[0.09]",
                    )}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        {item.highlight ? (
                          <Award className="h-4 w-4 shrink-0 text-amber-400" />
                        ) : null}
                        <h3
                          className={cn(
                            "text-sm font-semibold sm:text-[15px]",
                            item.highlight ? "text-amber-200" : "text-slate-100",
                          )}
                        >
                          {item.title[lang]}
                        </h3>
                      </div>
                      {item.note ? (
                        <p className="font-mono text-xs text-slate-400">
                          {item.note[lang]}
                        </p>
                      ) : null}
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="text-xs font-medium text-slate-300">
                        {item.issuer}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">
                        {item.date[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Verified Certifications & Trainings Strip */}
        <div className="mt-12">
          <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {copy.credentialsTitle[lang]}
          </h3>

          {/* Equal cards: preview on top, issuer and date, title, then one footer line */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((cred) => {
              const interactive = Boolean(cred.image);
              const thumb = cred.image
                ? cred.image.replace("/certs/", "/certs/thumbs/").replace(/\.png$/, ".webp")
                : null;
              const content = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/8 bg-[#0b1120]">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/cert:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,rgba(16,185,129,0.1),transparent_70%)]">
                        <GraduationCap className="h-8 w-8 text-emerald-400/75" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                          {copy.trainingTag[lang]}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-400">
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{cred.issuer}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">{cred.date[lang]}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-semibold leading-snug text-slate-100">{cred.title}</h4>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/8 pt-3">
                    <span className="min-w-0 truncate font-mono text-[11px] text-slate-500">
                      {cred.credentialId ? `ID · ${cred.credentialId}` : copy.trainingNote[lang]}
                    </span>
                    {interactive ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-300 transition-colors group-hover/cert:text-emerald-200">
                        <Eye className="h-3 w-3" />
                        <span>{copy.viewCert[lang]}</span>
                      </span>
                    ) : null}
                  </div>
                </>
              );

              const cardClass =
                "group/cert flex h-full flex-col rounded-2xl border border-white/10 bg-[#0d1526]/80 p-4 text-left transition-colors";

              if (interactive) {
                return (
                  <button
                    key={`${cred.issuer}-${cred.title}`}
                    type="button"
                    onClick={() => setActiveCert(cred)}
                    data-spot="card"
                    data-cursor="view"
                    data-cursor-label={lang === "en" ? "View" : "Lihat"}
                    className={cn(cardClass, "cursor-pointer hover:border-emerald-400/45")}
                  >
                    {content}
                  </button>
                );
              }

              return (
                <div
                  key={`${cred.issuer}-${cred.title}`}
                  data-spot="card"
                  className={cn(cardClass, "hover:border-white/20")}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Verified Certificate Lightbox */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {activeCert && activeCert.image ? (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeCert.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setActiveCert(null)}
                  className="fixed inset-0 z-[65] flex items-center justify-center bg-[#04070e]/85 p-4 backdrop-blur-md sm:p-6"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/14 bg-[#0d1526] shadow-2xl"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#0b1120] px-5 py-4">
                      <div>
                        <p className="font-mono text-[11px] font-semibold text-emerald-400">
                          {activeCert.issuer} · {activeCert.date[lang]}
                        </p>
                        <h3 className="mt-0.5 text-base font-bold text-slate-50 sm:text-lg">
                          {activeCert.title}
                        </h3>
                        {activeCert.credentialId ? (
                          <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                            Credential ID · {activeCert.credentialId}
                          </p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveCert(null)}
                        aria-label="Close certificate preview"
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 hover:border-emerald-400/50 hover:text-slate-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="bg-[#070b14] p-3 sm:p-5">
                      <img
                        src={activeCert.image}
                        alt={`${activeCert.issuer} — ${activeCert.title}`}
                        className="max-h-[70vh] w-full rounded-lg object-contain"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1120] px-5 py-3.5">
                      {activeCert.verifyUrl ? (
                        <a
                          href={activeCert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                        >
                          <span>{copy.verifyCert[lang]}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-slate-400">
                          {activeCert.issuer} · {activeCert.credentialId}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveCert(null)}
                        className="cursor-pointer font-mono text-xs text-slate-400 hover:text-slate-100"
                      >
                        ESC · {lang === "en" ? "Close" : "Tutup"}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
