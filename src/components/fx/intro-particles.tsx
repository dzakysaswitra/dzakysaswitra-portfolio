"use client";

import { useEffect, useRef, useState } from "react";
import { useIntro } from "@/context/intro-context";
import { useLanguage } from "@/context/language-context";
import { INTRO_SEEN_KEY } from "@/lib/intro";
import type { IntroBurstDetail } from "@/components/fx/portrait-field";

interface IntroParticle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  delay: number;
  colorIdx: 0 | 1 | 2 | 3;
}

const COLORS: ReadonlyArray<string> = [
  "#10b981",
  "#34d399",
  "#6ee7b7",
  "#f59e0b",
];

const TAU = Math.PI * 2;
const ASSEMBLE_MS = 1200;
const BURST_AT_S = 2.3;
const FADE_DURATION_S = 0.7;
const FINISH_AT_S = 3.2;

function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/**
 * Intro 3 ("Partikel jadi nama"):
 * Particles stream from an outer ring to assemble "DZAKY SASWITRA", hold
 * briefly, then burst outward while dispatching their positions via
 * `intro:burst` and calling `markRevealed()` so PortraitField assembles from them.
 */
export function IntroParticles() {
  const { introKey } = useIntro();
  return <IntroParticlesStage key={introKey} />;
}

function IntroParticlesStage() {
  const { markRevealed } = useIntro();
  const { lang } = useLanguage();
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || root.dataset.introSeen === "1" || window.scrollY > 120) {
      root.dataset.introSeen = "1";
      markRevealed();
      setActive(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      root.dataset.introSeen = "1";
      markRevealed();
      setActive(false);
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      root.dataset.introSeen = "1";
      markRevealed();
      setActive(false);
      return;
    }

    let cancelled = false;
    let raf = 0;
    let finished = false;
    let burstDone = false;
    let skipRequested = false;

    const blockScroll = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (
        [
          " ",
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
        ].includes(e.key)
      ) {
        e.preventDefault();
      }
      skipRef.current();
    };

    const releaseScroll = () => {
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockKeys);
    };

    const complete = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(raf);
      releaseScroll();
      root.dataset.introSeen = "1";
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Ignore restricted sessionStorage
      }
      markRevealed();
      if (!cancelled) setActive(false);
    };

    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockKeys);

    skipRef.current = () => {
      skipRequested = true;
    };

    // Absolute safety timeout in case fonts or rAF stall
    const hardFailsafe = window.setTimeout(complete, 4200);

    const start = async () => {
      // Wait for web fonts (max 800 ms) so Plus Jakarta Sans 800 is sampled accurately
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => window.setTimeout(resolve, 800)),
      ]);
      if (cancelled || finished) return;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Resolve hashed next/font family name from CSS custom property
      const rawFontVar = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-jakarta")
        .trim();
      const fontFamily = rawFontVar
        ? `${rawFontVar}, "Plus Jakarta Sans", system-ui, sans-serif`
        : `"Plus Jakarta Sans", system-ui, sans-serif`;

      const off = document.createElement("canvas");
      off.width = Math.ceil(W);
      off.height = Math.ceil(H);
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) {
        complete();
        return;
      }

      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";

      const isMobile = W < 640;
      const centerY = H * 0.47;
      if (isMobile) {
        const fs = Math.round(W * 0.16);
        octx.font = `800 ${fs}px ${fontFamily}`;
        octx.fillText("DZAKY", W / 2, H * 0.38);
        octx.fillText("SASWITRA", W / 2, H * 0.56);
      } else {
        const fs = Math.round(Math.min(W * 0.085, 140));
        octx.font = `800 ${fs}px ${fontFamily}`;
        octx.fillText("DZAKY SASWITRA", W / 2, centerY);
      }

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(3, Math.round(W / 240));
      const radius = step * 0.42;
      const longest = Math.max(W, H);
      const rng = createRng(77);

      const particles: IntroParticle[] = [];
      let altColor = 0;

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) {
            const angle = rng() * TAU;
            const dist = longest * (0.5 + rng() * 0.5);
            const isGold = rng() < 0.12;
            const colorIdx = (isGold ? 3 : altColor++ % 3) as 0 | 1 | 2 | 3;
            const sx = W / 2 + Math.cos(angle) * dist;
            const sy = H / 2 + Math.sin(angle) * dist;
            particles.push({
              sx,
              sy,
              tx: x,
              ty: y,
              x: sx,
              y: sy,
              vx: 0,
              vy: 0,
              delay: (x / W) * 0.45 + rng() * 0.25,
              colorIdx,
            });
          }
        }
      }

      if (particles.length === 0) {
        complete();
        return;
      }

      let t0 = performance.now();
      let last = t0;

      const tick = (now: number) => {
        if (cancelled || finished) return;

        if (skipRequested) {
          skipRequested = false;
          if ((now - t0) / 1000 < BURST_AT_S) {
            t0 = now - BURST_AT_S * 1000;
          }
        }

        const tt = (now - t0) / 1000;
        const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
        last = now;

        ctx.clearRect(0, 0, W, H);

        // Background solid #070b14 before burst, fading smoothly 2.3s -> 3.0s
        const bgAlpha =
          tt < BURST_AT_S
            ? 1
            : Math.max(0, 1 - (tt - BURST_AT_S) / FADE_DURATION_S);
        if (bgAlpha > 0) {
          ctx.fillStyle = `rgba(7, 11, 20, ${bgAlpha.toFixed(3)})`;
          ctx.fillRect(0, 0, W, H);
        }

        if (tt >= BURST_AT_S && !burstDone) {
          burstDone = true;
          releaseScroll();
          if (overlayRef.current) {
            overlayRef.current.dataset.fading = "1";
          }

          // Dispatch current particle positions so PortraitField can assemble from them
          const burstPoints: Array<{ x: number; y: number }> = [];
          const stride = Math.max(1, Math.floor(particles.length / 450));
          for (let i = 0; i < particles.length; i += stride) {
            burstPoints.push({ x: particles[i].x, y: particles[i].y });
          }
          window.dispatchEvent(
            new CustomEvent<IntroBurstDetail>("intro:burst", {
              detail: { points: burstPoints },
            }),
          );

          // Persist seen flag right on burst so a quick refresh never replays
          try {
            window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
          } catch {
            // Ignore restricted storage
          }

          markRevealed();
        }

        // Update particle positions
        if (tt < BURST_AT_S) {
          const durSec = ASSEMBLE_MS / 1000;
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const q = Math.min(1, Math.max(0, (tt - p.delay) / durSec));
            const e = 1 - Math.pow(1 - q, 3);
            p.x = p.sx + (p.tx - p.sx) * e;
            p.y = p.sy + (p.ty - p.sy) * e;
          }
        } else {
          const gravity = W * 0.25;
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (p.vx === 0 && p.vy === 0) {
              const ex = p.x - W / 2;
              const ey = p.y - centerY;
              const dd = Math.hypot(ex, ey) || 1;
              const speed = W * (0.35 + rng() * 0.6);
              p.vx = (ex / dd) * speed;
              p.vy = (ey / dd) * speed - W * 0.08;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += gravity * dt;
          }
        }

        // Batched draw by color (4 fills per frame)
        const particleAlpha =
          tt < BURST_AT_S
            ? 0.94
            : Math.max(0, 0.94 * (1 - (tt - BURST_AT_S) / FADE_DURATION_S));

        if (particleAlpha > 0.005) {
          ctx.globalAlpha = particleAlpha;
          for (let c = 0; c < 4; c++) {
            ctx.fillStyle = COLORS[c];
            ctx.beginPath();
            for (let i = 0; i < particles.length; i++) {
              const p = particles[i];
              if (p.colorIdx !== c) continue;
              ctx.moveTo(p.x + radius, p.y);
              ctx.arc(p.x, p.y, radius, 0, TAU);
            }
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }

        if (tt < FINISH_AT_S) {
          raf = window.requestAnimationFrame(tick);
        } else {
          complete();
        }
      };

      raf = window.requestAnimationFrame(tick);
    };

    void start();

    return () => {
      cancelled = true;
      window.clearTimeout(hardFailsafe);
      window.cancelAnimationFrame(raf);
      releaseScroll();
    };
  }, [markRevealed]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      className="intro-particles fixed inset-0 z-[90] cursor-pointer"
      onPointerDown={() => skipRef.current()}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          skipRef.current();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="intro-particles__skip fixed right-5 bottom-5 z-10 cursor-pointer rounded-full border border-white/15 bg-[#0d1526]/85 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300 backdrop-blur-sm transition-all hover:border-emerald-400/50 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:right-7 sm:bottom-7"
      >
        {lang === "id" ? "Lewati" : "Skip"}
      </button>
    </div>
  );
}
