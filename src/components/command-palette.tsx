"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Copy,
  Download,
  Github,
  Globe,
  Hash,
  Linkedin,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useIntro } from "@/context/intro-context";
import { useLanguage } from "@/context/language-context";
import { useProjectModal } from "@/context/project-modal-context";
import { PROJECTS, SITE_META } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const GROUP_LABELS = {
  projects: { en: "Projects", id: "Proyek" },
  actions: { en: "Quick actions", id: "Aksi cepat" },
  sections: { en: "Go to section", id: "Pindah ke bagian" },
} as const;

interface CommandItem {
  id: string;
  group: "projects" | "actions" | "sections";
  title: string;
  subtitle: string;
  keywords: string;
  icon: "project" | "section" | "cv" | "copy" | "lang" | "replay" | "github" | "linkedin";
  run: () => void;
}

export function CommandPalette() {
  const { lang, toggleLang } = useLanguage();
  const { openProject } = useProjectModal();
  const { replayIntro } = useIntro();

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Listen for Ctrl+K / Cmd+K and custom button open event
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("palette:open", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("palette:open", onOpenEvent);
    };
  }, []);

  // Lock body scroll & pause BackgroundField while open
  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIdx(0);
      return;
    }
    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.dataset.modalOpen = "1";

    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      delete root.dataset.modalOpen;
    };
  }, [open]);

  const jumpTo = (hash: string) => {
    setOpen(false);
    const id = hash.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const items = useMemo<CommandItem[]>(() => {
    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "projects",
      title: p.title,
      subtitle: p.subtitle[lang],
      keywords: `${p.title} ${p.subtitle.en} ${p.subtitle.id} ${p.methods.join(" ")} ${p.event.en}`,
      icon: "project",
      run: () => {
        setOpen(false);
        openProject(p);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-cv",
        group: "actions",
        title: lang === "en" ? "Download Resume (PDF)" : "Unduh CV (PDF)",
        subtitle: SITE_META.cvFilename,
        keywords: "cv resume pdf download unduh",
        icon: "cv",
        run: () => {
          setOpen(false);
          const a = document.createElement("a");
          a.href = SITE_META.cvPath;
          a.download = SITE_META.cvFilename;
          a.click();
        },
      },
      {
        id: "act-email",
        group: "actions",
        title: lang === "en" ? "Copy Email Address" : "Salin Alamat Email",
        subtitle: SITE_META.email,
        keywords: "email mail contact kontak copy salin zakysaja",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(SITE_META.email);
            setToast(lang === "en" ? "Email copied!" : "Email tersalin!");
            window.setTimeout(() => {
              setToast(null);
              setOpen(false);
            }, 650);
          } catch {
            setOpen(false);
          }
        },
      },
      {
        id: "act-lang",
        group: "actions",
        title:
          lang === "en"
            ? "Switch Language to Bahasa Indonesia"
            : "Ganti Bahasa ke English",
        subtitle: lang === "en" ? "EN → ID" : "ID → EN",
        keywords: "language bahasa english indonesia toggle switch en id",
        icon: "lang",
        run: () => {
          toggleLang();
          setOpen(false);
        },
      },
      {
        id: "act-replay",
        group: "actions",
        title:
          lang === "en"
            ? "Replay Particle Intro Animation"
            : "Putar Ulang Animasi Intro Partikel",
        subtitle:
          lang === "en"
            ? "Watch name particles morph into portrait"
            : "Lihat partikel nama pecah menjadi potret",
        keywords: "intro replay animation animasi partikel restart putar ulang",
        icon: "replay",
        run: () => {
          setOpen(false);
          replayIntro();
        },
      },
      {
        id: "act-github",
        group: "actions",
        title: "GitHub — dzakysaswitra",
        subtitle: SITE_META.github,
        keywords: "github repo code kode",
        icon: "github",
        run: () => {
          setOpen(false);
          window.open(SITE_META.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "actions",
        title: "LinkedIn — Dzaky Saswitra",
        subtitle: SITE_META.linkedin,
        keywords: "linkedin profile profil",
        icon: "linkedin",
        run: () => {
          setOpen(false);
          window.open(SITE_META.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    const sectionItems: CommandItem[] = [
      {
        id: "sec-projects",
        group: "sections",
        title: lang === "en" ? "Projects & Dashboards" : "Proyek & Dashboard",
        subtitle: "#projects",
        keywords: "projects karya dashboard ml",
        icon: "section",
        run: () => jumpTo("#projects"),
      },
      {
        id: "sec-quant",
        group: "sections",
        title:
          lang === "en"
            ? "Interactive Quant Risk Lab"
            : "Lab Risiko Kuantitatif Interaktif",
        subtitle: "#quant-lab · Merton & VaR Simulator",
        keywords: "quant lab merton var stress test tlkm simulator",
        icon: "section",
        run: () => jumpTo("#quant-lab"),
      },
      {
        id: "sec-exp",
        group: "sections",
        title: lang === "en" ? "Experience (Bea Cukai)" : "Pengalaman (Bea Cukai)",
        subtitle: "#experience",
        keywords: "experience pengalaman kppbc bea cukai tanjung emas",
        icon: "section",
        run: () => jumpTo("#experience"),
      },
      {
        id: "sec-org",
        group: "sections",
        title:
          lang === "en"
            ? "Organizations & Committees"
            : "Organisasi & Kepanitiaan",
        subtitle: "#organizations · BIOSS UNDIP",
        keywords: "organizations organisasi bioss dokter data sbs",
        icon: "section",
        run: () => jumpTo("#organizations"),
      },
      {
        id: "sec-awards",
        group: "sections",
        title:
          lang === "en"
            ? "Awards & Verified Certificates"
            : "Prestasi & Sertifikat Terverifikasi",
        subtitle: "#awards · Gelar Rasa, IBM, DataCamp",
        keywords: "awards prestasi gelar rasa ibm datacamp sql sertifikat",
        icon: "section",
        run: () => jumpTo("#awards"),
      },
      {
        id: "sec-edu",
        group: "sections",
        title: lang === "en" ? "Education & Skills" : "Pendidikan & Keahlian",
        subtitle: "#education · #skills · UNDIP GPA 3.90",
        keywords: "education pendidikan undip ipk gpa skills keahlian python r",
        icon: "section",
        run: () => jumpTo("#education"),
      },
      {
        id: "sec-contact",
        group: "sections",
        title: lang === "en" ? "Contact" : "Kontak",
        subtitle: "#contact",
        keywords: "contact kontak email",
        icon: "section",
        run: () => jumpTo("#contact"),
      },
    ];

    return [...projectItems, ...actionItems, ...sectionItems];
  }, [lang, openProject, toggleLang, replayIntro]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].run();
    }
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-emerald-400/90";
    switch (icon) {
      case "project":
        return <BookOpen className={cls} />;
      case "cv":
        return <Download className={cls} />;
      case "copy":
        return <Copy className={cls} />;
      case "lang":
        return <Globe className={cls} />;
      case "replay":
        return <RotateCcw className={cls} />;
      case "github":
        return <Github className={cls} />;
      case "linkedin":
        return <Linkedin className={cls} />;
      default:
        return <Hash className="h-4 w-4 shrink-0 text-amber-400/85" />;
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "en" ? "Quick command menu" : "Menu perintah cepat"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#04070e]/80 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/14 bg-[#0d1526] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#0b1120] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-emerald-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={
                  lang === "en"
                    ? "Search projects, quant lab, CV, certificates, or actions..."
                    : "Cari proyek, quant lab, CV, sertifikat, atau aksi cepat..."
                }
                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              {toast ? (
                <span className="shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  {toast}
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 text-slate-400 hover:text-slate-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center font-mono text-xs text-slate-500">
                  {lang === "en"
                    ? `No results matching "${query}"`
                    : `Tidak ada hasil untuk "${query}"`}
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIdx;
                  const firstOfGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {firstOfGroup ? (
                        <p
                          className={cn(
                            "px-3.5 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500",
                            idx === 0 ? "pt-1" : "pt-3",
                          )}
                        >
                          {GROUP_LABELS[item.group][lang]}
                        </p>
                      ) : null}
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => item.run()}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors",
                        selected
                          ? "bg-emerald-500/14 text-slate-50"
                          : "text-slate-300 hover:bg-white/[0.04]",
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {renderIcon(item.icon)}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold">
                            {item.title}
                          </div>
                          <div className="truncate font-mono text-[11px] text-slate-400">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-opacity",
                          selected
                            ? "text-emerald-300 opacity-100"
                            : "opacity-0",
                        )}
                      />
                    </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts Hint */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0b1120] px-4 py-2.5 font-mono text-[10px] text-slate-500">
              <span>
                {lang === "en"
                  ? "↑↓ move · Enter open · Esc close"
                  : "↑↓ pilih · Enter buka · Esc tutup"}
              </span>
              <span>
                {filtered.length} {lang === "en" ? "results" : "hasil"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
