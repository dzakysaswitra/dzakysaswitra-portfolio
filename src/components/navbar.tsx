"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { ArrowUpRight, Download, Menu, Search, X } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { SITE_META, UI_COPY } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "projects", key: "projects" as const },
  { id: "experience", key: "experience" as const },
  { id: "organizations", key: "organizations" as const },
  { id: "awards", key: "awards" as const },
  { id: "education", key: "education" as const },
  { id: "skills", key: "skills" as const },
];

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // Windows and Linux use Ctrl K; Apple keyboards show ⌘K. Set after mount to keep hydration stable.
  const [shortcut, setShortcut] = useState("Ctrl K");

  useEffect(() => {
    const platform = navigator.platform || navigator.userAgent;
    if (/Mac|iPhone|iPad|iPod/i.test(platform)) setShortcut("⌘K");
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Scroll spy: the active link is the section that crosses a line 35% down
  // the viewport. Sections without a nav link (hero, highlights, quant lab)
  // clear it, so a link never stays lit after you scroll away from it.
  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((i) => i.id), "contact"];
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 18);
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }
      const probe = window.innerHeight * 0.35;
      let current = "";
      for (const id of sectionIds) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= probe && rect.bottom > probe) {
          current = id;
          break;
        }
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#070b14]/95 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-sans text-base font-extrabold tracking-[-0.04em] text-slate-50"
        >
          <span>{SITE_META.shortWordmark}</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 transition-transform duration-300 group-hover:scale-125" />
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const label = UI_COPY.nav[item.key][lang];
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium transition-colors",
                  isActive ? "text-slate-50" : "text-slate-400 hover:text-slate-100",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-all duration-300",
                    isActive
                      ? "scale-100 bg-emerald-400"
                      : "scale-0 bg-emerald-400/0",
                  )}
                />
                <span className="nav-roll">
                  <span>{label}</span>
                  <span aria-hidden="true">{label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Quick search (opens the command palette; Ctrl K / ⌘K) */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("palette:open"))}
            aria-label={
              lang === "en"
                ? `Search the portfolio (${shortcut})`
                : `Cari di portofolio (${shortcut})`
            }
            title={lang === "en" ? `Search (${shortcut})` : `Cari (${shortcut})`}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-[#0f172a]/85 px-2.5 text-slate-400 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <kbd className="hidden whitespace-nowrap rounded border border-white/12 bg-white/[0.04] px-1.5 py-px font-mono text-[10px] leading-4 text-slate-400 md:inline">
              {shortcut}
            </kbd>
          </button>

          {/* Bilingual Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex shrink-0 items-center rounded-full border border-white/12 bg-[#0f172a]/85 p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 font-medium transition-colors",
                lang === "en"
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-400 hover:text-slate-100",
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 font-medium transition-colors",
                lang === "id"
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-400 hover:text-slate-100",
              )}
            >
              ID
            </button>
          </div>

          {/* Resume PDF Download */}
          <a
            href={SITE_META.cvPath}
            download={SITE_META.cvFilename}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span>{UI_COPY.nav.downloadCv[lang]}</span>
          </a>

          {/* Contact CTA */}
          <a
            href="#contact"
            className="group hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400 sm:inline-flex"
          >
            <span>{UI_COPY.nav.contact[lang]}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0f172a]/80 text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-emerald-400 via-emerald-500 to-amber-400"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 -z-10 bg-black/50 backdrop-blur-[2px] lg:hidden"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="border-b border-white/10 bg-[#0b1120]/98 px-5 py-5 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      activeSection === item.id
                        ? "bg-emerald-500/12 text-emerald-300"
                        : "text-slate-300 hover:bg-white/[0.04] hover:text-slate-50",
                    )}
                  >
                    <span>{UI_COPY.nav[item.key][lang]}</span>
                    {activeSection === item.id ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ) : null}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-amber-300 hover:bg-white/[0.04]"
                >
                  <span>{UI_COPY.nav.contact[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <div className="mt-3 border-t border-white/10 pt-3">
                  <a
                    href={SITE_META.cvPath}
                    download={SITE_META.cvFilename}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    <Download className="h-4 w-4" />
                    <span>{UI_COPY.hero.cvCta[lang]}</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
