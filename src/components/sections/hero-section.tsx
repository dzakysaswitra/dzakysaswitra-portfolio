"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import PathDrawingPortfolioHero from "@/components/ui/path-drawing-portfolio-hero";
import { Magnetic } from "@/components/fx/magnetic";
import { PortraitField } from "@/components/fx/portrait-field";
import { useIntro } from "@/context/intro-context";
import { useLanguage } from "@/context/language-context";
import { SITE_META, UI_COPY } from "@/data/portfolio";

export function HeroSection() {
  const { lang } = useLanguage();
  const { revealed } = useIntro();
  const reduceMotion = useReducedMotion();

  // As the content sheet rises, the hero recedes: it shrinks toward its bottom edge and fades.
  // Under reduced motion, globals.css pins .hero-recede to its resting state.
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  return (
    <div
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(16,185,129,0.14),transparent_68%),radial-gradient(ellipse_50%_42%_at_82%_76%,rgba(245,158,11,0.08),transparent_58%)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-b from-transparent to-[#070b14]/35"
      />
      <motion.div
        className="hero-recede"
        style={{
          scale: heroScale,
          opacity: heroOpacity,
          transformOrigin: "50% 100%",
        }}
      >
        <PathDrawingPortfolioHero
          brand={SITE_META.brandUpper}
          eyebrow={UI_COPY.hero.eyebrow[lang]}
          tagline={UI_COPY.hero.tagline[lang]}
          fromColor="#10b981"
          toColor="#f59e0b"
          scrollHref="#projects"
          scrollLabel={UI_COPY.hero.scrollLabel[lang]}
          revealed={revealed}
          portrait={
            <PortraitField
              src="/profile-hero.webp"
              alt={lang === "en" ? "Photo of Dzaky Saswitra" : "Foto Dzaky Saswitra"}
              revealed={revealed}
              className="h-[46svh] sm:h-[min(56svh,560px)] lg:h-[min(64svh,720px)]"
            />
          }
        >
          {/* Primary CTA Bar + Magnetic Social Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }
            }
            className="mt-5 flex w-full flex-col items-center sm:mt-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <span>{UI_COPY.hero.exploreCta[lang]}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={SITE_META.cvPath}
                  download={SITE_META.cvFilename}
                  className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#10182b]/90 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-400/60 hover:text-amber-300"
                >
                  <Download className="h-4 w-4" />
                  <span>{UI_COPY.hero.cvCta[lang]}</span>
                </a>
              </Magnetic>

              <div className="flex items-center gap-1.5 pl-1">
                <Magnetic strength={0.4} max={8}>
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#0f172a]/85 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.4} max={8}>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#0f172a]/85 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.4} max={8}>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    aria-label="Send email"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#0f172a]/85 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </motion.div>
        </PathDrawingPortfolioHero>
      </motion.div>
    </div>
  );
}
