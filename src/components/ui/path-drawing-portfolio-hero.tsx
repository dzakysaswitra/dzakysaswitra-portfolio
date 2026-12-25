"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

type SvgPathDrawingTextAnimationProps = {
  text: string;
  fromColor?: string;
  toColor?: string;
  strokeWidth?: number;
  /** Seconds for one full draw pass */
  durationSec?: number;
  /** Restart from the beginning as soon as the draw finishes */
  loop?: boolean;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  fontSize?: number;
  /** Mouse lens that shows the solid gradient fill under the pointer */
  lens?: boolean;
  /** Lens radius in screen pixels */
  lensRadius?: number;
  /** Wait to start stroke drawing until intro overlay reveals the Hero */
  revealed?: boolean;
  className?: string;
};

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("svg raster failed"));
    img.src = url;
  });
}

function countOpaque(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
): number {
  const data = ctx.getImageData(0, 0, w, h).data;
  let n = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 12) n += 1;
  }
  return n;
}

async function rasterInk(
  source: SVGSVGElement,
  apply: (text: SVGTextElement) => void,
): Promise<number> {
  const clone = source.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.querySelectorAll("[data-blueprint-text], [data-lens-layer]").forEach((el) => el.remove());
  const text = clone.querySelector("[data-animated-text]") ?? clone.querySelector("text");
  if (!text) return 0;
  apply(text as SVGTextElement);
  text.setAttribute("stroke", "#ffffff");
  (text as SVGTextElement).style.stroke = "#ffffff";

  const vb = source.viewBox.baseVal;
  const w = Math.max(1, Math.round(vb.width || 800));
  const h = Math.max(1, Math.round(vb.height || 160));
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.style.visibility = "visible";

  const xml = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    const cw = Math.max(1, Math.round(w * 0.45));
    const ch = Math.max(1, Math.round(h * 0.45));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return 0;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, 0, 0, cw, ch);
    return countOpaque(ctx, cw, ch);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Smallest dash length that renders the same ink as the finished glyph */
async function measureExactDashLength(svg: SVGSVGElement): Promise<number> {
  const full = await rasterInk(svg, (text) => {
    text.style.strokeDasharray = "none";
    text.style.strokeDashoffset = "0";
  });
  if (full <= 0) {
    throw new Error("empty ink");
  }

  const covered = async (dash: number) => {
    const ink = await rasterInk(svg, (text) => {
      text.style.strokeDasharray = `${dash} 100000`;
      text.style.strokeDashoffset = "0";
    });
    return ink >= full * 0.994;
  };

  let hi = 64;
  while (hi < 24000 && !(await covered(hi))) {
    hi *= 2;
  }

  let lo = 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (await covered(mid)) hi = mid;
    else lo = mid + 1;
  }

  return Math.max(780, Math.ceil(lo * 1.52));
}

/**
 * Draws SVG text via stroke-dashoffset over a subtle architectural blueprint
 * layer so the wordmark stays 100% legible at every frame, holding cleanly
 * at full completion before starting the next draw cycle. With `lens`, a
 * circle under the mouse reveals the name filled with the stroke gradient.
 */
export function SvgPathDrawingTextAnimation({
  text,
  fromColor = "#10b981",
  toColor = "#f59e0b",
  strokeWidth = 2,
  durationSec = 4.2,
  loop = true,
  viewBoxWidth = 800,
  viewBoxHeight = 160,
  fontSize = 88,
  lens = false,
  lensRadius = 92,
  revealed = true,
  className,
}: SvgPathDrawingTextAnimationProps) {
  const reactId = useId().replace(/:/g, "");
  const gradientId = `pathGradient-${reactId}`;
  const lensMaskId = `pathLensMask-${reactId}`;
  const lensFadeId = `pathLensFade-${reactId}`;
  const wrapRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const lensRef = useRef<SVGCircleElement>(null);
  const [dashLength, setDashLength] = useState(0);
  // Client-only flag: the first client render must match the server HTML, or
  // React keeps the server's `visibility: hidden` for reduced-motion visitors.
  const [mounted, setMounted] = useState(false);
  const [hitBox, setHitBox] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);
  const reduceMotion = useReducedMotion();
  const display = text.trim();

  useEffect(() => {
    setMounted(true);
  }, []);

  // The lens zone hugs the glyphs (plus a margin), in % of the viewBox so it scales with the SVG.
  useEffect(() => {
    if (!lens || !display) return;
    let cancelled = false;
    void document.fonts.ready.then(() => {
      const el = textRef.current;
      if (cancelled || !el) return;
      try {
        const b = el.getBBox();
        if (!b.width || !b.height) return;
        const padX = fontSize * 0.2;
        const padY = fontSize * 0.14;
        const x = Math.max(0, b.x - padX);
        const y = Math.max(0, b.y - padY);
        const w = Math.min(viewBoxWidth - x, b.width + padX * 2);
        const h = Math.min(viewBoxHeight - y, b.height + padY * 2);
        setHitBox({
          left: (x / viewBoxWidth) * 100,
          top: (y / viewBoxHeight) * 100,
          width: (w / viewBoxWidth) * 100,
          height: (h / viewBoxHeight) * 100,
        });
      } catch {
        // getBBox can throw while the SVG is detached; the lens then stays off
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lens, display, fontSize, viewBoxWidth, viewBoxHeight]);

  useEffect(() => {
    if (!display || reduceMotion) return;
    const svg = svgRef.current;
    if (!svg) return;

    let cancelled = false;
    const run = async () => {
      try {
        await document.fonts.ready;
        if (cancelled || !svgRef.current) return;
        const dash = await measureExactDashLength(svgRef.current);
        if (!cancelled) setDashLength(dash);
      } catch {
        const el = textRef.current;
        if (!el || cancelled) return;
        const width =
          el.getComputedTextLength() || display.length * fontSize * 0.62;
        setDashLength(Math.max(1, Math.ceil(width * 1.15)));
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [display, fontSize, viewBoxWidth, strokeWidth, reduceMotion]);

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    if (reduceMotion || dashLength <= 0) {
      el.style.strokeDashoffset = "0";
      el.style.strokeDasharray = "none";
      return;
    }

    el.style.strokeDasharray = `${dashLength} ${dashLength}`;
    el.style.strokeDashoffset = String(dashLength);

    if (!revealed) {
      return;
    }

    const drawMs = Math.max(0.8, durationSec) * 1000;
    const holdMs = 2800;
    const unitsPerMs = dashLength / drawMs;
    let offset = dashLength;
    let holdElapsed = 0;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (offset > 0) {
        offset = Math.max(0, offset - unitsPerMs * dt);
        el.style.strokeDashoffset = String(offset);
      } else {
        if (!loop) {
          el.style.strokeDashoffset = "0";
          return;
        }
        holdElapsed += dt;
        if (holdElapsed >= holdMs) {
          holdElapsed = 0;
          offset = dashLength;
          el.style.strokeDashoffset = String(offset);
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [dashLength, durationSec, loop, reduceMotion, revealed]);

  // Lens: follows the mouse over the wordmark and eases its radius in and out.
  useEffect(() => {
    if (!lens) return;
    const zone = hitRef.current;
    const svg = svgRef.current;
    const circle = lensRef.current;
    if (!zone || !svg || !circle) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { x: -999, y: -999, tx: -999, ty: -999, r: 0, tr: 0 };
    let raf = 0;
    let last = 0;

    const toSvg = (clientX: number, clientY: number) => {
      const rect = svg.getBoundingClientRect();
      const sx = rect.width / viewBoxWidth || 1;
      const sy = rect.height / viewBoxHeight || 1;
      return { x: (clientX - rect.left) / sx, y: (clientY - rect.top) / sy, scale: sx };
    };

    const tick = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000 || 1 / 60);
      last = now;
      const kp = calm ? 1 : 1 - Math.exp(-dt / 0.08);
      const kr = calm ? 1 : 1 - Math.exp(-dt / 0.14);
      state.x += (state.tx - state.x) * kp;
      state.y += (state.ty - state.y) * kp;
      state.r += (state.tr - state.r) * kr;
      circle.setAttribute("cx", state.x.toFixed(2));
      circle.setAttribute("cy", state.y.toFixed(2));
      circle.setAttribute("r", Math.max(0, state.r).toFixed(2));
      const moving =
        Math.abs(state.tx - state.x) > 0.05 ||
        Math.abs(state.ty - state.y) > 0.05 ||
        Math.abs(state.tr - state.r) > 0.05;
      if (moving) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
        if (state.tr === 0) circle.setAttribute("r", "0");
      }
    };

    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const p = toSvg(e.clientX, e.clientY);
      if (state.r < 0.5) {
        state.x = p.x;
        state.y = p.y;
      }
      state.tx = p.x;
      state.ty = p.y;
      state.tr = lensRadius / p.scale;
      kick();
    };

    const onLeave = () => {
      state.tr = 0;
      kick();
    };

    zone.addEventListener("pointermove", onMove, { passive: true });
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, [lens, lensRadius, viewBoxWidth, viewBoxHeight]);

  if (!display) return null;

  const ready = dashLength > 0 || (mounted && Boolean(reduceMotion));

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative flex w-full items-center justify-center",
        className,
      )}
    >
      {lens ? (
        <div
          ref={hitRef}
          aria-hidden="true"
          data-cursor="lens"
          data-cursor-size={String(lensRadius * 2)}
          className="absolute z-10"
          style={
            hitBox
              ? {
                  left: `${hitBox.left}%`,
                  top: `${hitBox.top}%`,
                  width: `${hitBox.width}%`,
                  height: `${hitBox.height}%`,
                }
              : { display: "none" }
          }
        />
      ) : null}
      <svg
        ref={svgRef}
        width={viewBoxWidth}
        height={viewBoxHeight}
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="h-auto w-full max-w-full overflow-visible"
        role="img"
        aria-label={display}
        style={{ visibility: ready ? "visible" : "hidden" }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
          {lens ? (
            <>
              <radialGradient id={lensFadeId}>
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="80%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#000000" />
              </radialGradient>
              <mask
                id={lensMaskId}
                maskUnits="userSpaceOnUse"
                x={-viewBoxWidth}
                y={-viewBoxHeight}
                width={viewBoxWidth * 3}
                height={viewBoxHeight * 3}
              >
                <circle ref={lensRef} cx="-999" cy="-999" r="0" fill={`url(#${lensFadeId})`} />
              </mask>
            </>
          ) : null}
        </defs>

        {/* Subtle permanent blueprint base so brand name is always crisp & readable */}
        <text
          data-blueprint-text
          x="50%"
          y="53%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="rgba(248, 250, 252, 0.045)"
          stroke="rgba(248, 250, 252, 0.18)"
          strokeWidth={strokeWidth * 0.65}
          strokeLinejoin="round"
          strokeLinecap="round"
          fontSize={fontSize}
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Arial, Helvetica, sans-serif"
          letterSpacing="0.03em"
          aria-hidden="true"
        >
          {display}
        </text>

        {/* Lens layer: the solid gradient fill, visible only inside the mouse lens */}
        {lens ? (
          <text
            data-lens-layer
            x="50%"
            y="53%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={`url(#${gradientId})`}
            stroke="rgba(248, 250, 252, 0.35)"
            strokeWidth={strokeWidth * 0.5}
            fontSize={fontSize}
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Arial, Helvetica, sans-serif"
            letterSpacing="0.03em"
            mask={`url(#${lensMaskId})`}
            aria-hidden="true"
          >
            {display}
          </text>
        ) : null}

        {/* Animated Emerald-to-Gold path-drawing foreground stroke */}
        <text
          ref={textRef}
          data-animated-text
          x="50%"
          y="53%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          fontSize={fontSize}
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, Arial, Helvetica, sans-serif"
          letterSpacing="0.03em"
        >
          {display}
        </text>
      </svg>
    </div>
  );
}

export type PathDrawingPortfolioHeroProps = {
  /** Display name (brand / person) drawn large as an SVG path */
  brand: string;
  /** Short role or tagline under the name */
  tagline?: string;
  /** Small label above the name (e.g. Portfolio) */
  eyebrow?: string;
  /** Gradient start color */
  fromColor?: string;
  /** Gradient end color */
  toColor?: string;
  /** Scroll target anchor href */
  scrollHref?: string;
  /** Scroll cue text */
  scrollLabel?: string;
  /** Hold the entrance until this turns true (e.g. while an intro overlay plays) */
  revealed?: boolean;
  /** Mouse lens over the name */
  lens?: boolean;
  /** Optional interactive data-dot portrait rendered behind the lower name overlap */
  portrait?: ReactNode;
  /** Extra slot (for follow-up actions & widgets) */
  children?: ReactNode;
  className?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
const PARALLAX_SPRING = { stiffness: 110, damping: 20, mass: 0.7 };

/**
 * Portfolio hero: path-drawn name on loop + soft entrance fade.
 * Transparent background — place it over your own page backdrop.
 * The name and the copy drift a few pixels against the mouse for depth.
 */
export default function PathDrawingPortfolioHero({
  brand,
  tagline = "Quantitative Risk, Statistical Modeling & Interactive Dashboards",
  eyebrow = "Portfolio",
  fromColor = "#10b981",
  toColor = "#f59e0b",
  scrollHref = "#projects",
  scrollLabel = "Scroll",
  revealed = true,
  lens = true,
  portrait,
  children,
  className,
}: PathDrawingPortfolioHeroProps) {
  const name = brand.trim();
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, PARALLAX_SPRING);
  const smy = useSpring(my, PARALLAX_SPRING);
  const nameX = useTransform(smx, (v) => v * -14);
  const nameY = useTransform(smy, (v) => v * -8);
  const copyX = useTransform(smx, (v) => v * -5);
  const copyY = useTransform(smy, (v) => v * -3);

  if (!name) return null;

  const show = revealed || Boolean(reduceMotion);
  const timing = (delay: number, duration: number) =>
    reduceMotion ? { duration: 0 } : { duration, delay, ease: EASE };

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      data-path-drawing-hero
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        "relative flex min-h-[100svh] w-full flex-col items-center justify-center",
        "bg-transparent text-white",
        className,
      )}
    >
      <div
        className={cn(
          "relative z-10 flex w-full max-w-6xl flex-col items-center px-5 text-center sm:px-8",
          portrait
            ? "pb-20 pt-20 sm:pb-20 sm:pt-20 lg:pb-16 lg:pt-20"
            : "pb-24 pt-22 sm:pb-24 sm:pt-24",
        )}
      >
        {eyebrow ? (
          <motion.div style={{ x: copyX, y: copyY }} className="relative z-20">
            <motion.p
              className={cn(
                "font-mono text-[0.68rem] font-medium uppercase tracking-[0.26em] text-emerald-400/90 sm:text-xs",
                portrait ? "mb-2 sm:mb-2" : "mb-3 sm:mb-4",
              )}
              initial={{ opacity: 0, y: 12 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={timing(0.05, 0.7)}
            >
              {eyebrow}
            </motion.p>
          </motion.div>
        ) : null}

        {/* Interactive Data-Dot Portrait Layer */}
        {portrait ? (
          <div className="relative z-10 flex w-full justify-center">
            {portrait}
          </div>
        ) : null}

        <h1 className="sr-only">{name}</h1>

        {/* Name + Tagline + CTA Block (overlaps lower shoulder region on desktop) */}
        <div
          className={cn(
            "relative z-20 flex w-full flex-col items-center",
            portrait &&
              "pointer-events-none -mt-[3svh] sm:-mt-[min(15svh,145px)] lg:-mt-[min(21svh,215px)]",
          )}
        >
          {portrait ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-8 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 62% 58% at 50% 48%, rgba(7,11,20,0.82) 0%, rgba(7,11,20,0.52) 44%, transparent 72%)",
              }}
            />
          ) : null}

          <motion.div
            className="pointer-events-auto w-full"
            style={{ x: nameX, y: nameY }}
          >
            <motion.div
              className="w-full"
              initial={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
              animate={
                show
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, scale: 0.97, filter: "blur(6px)" }
              }
              transition={timing(0.12, 0.95)}
            >
              <SvgPathDrawingTextAnimation
                text={name}
                fromColor={fromColor}
                toColor={toColor}
                className="w-full"
                fontSize={name.length > 12 ? 96 : name.length > 8 ? 108 : 148}
                viewBoxWidth={name.length > 12 ? 1220 : name.length > 8 ? 1100 : 860}
                viewBoxHeight={name.length > 8 ? 150 : 210}
                strokeWidth={2.4}
                durationSec={4.2}
                lens={lens}
                revealed={show}
                loop
              />
            </motion.div>
          </motion.div>

          {tagline ? (
            <motion.div
              style={{ x: copyX, y: copyY }}
              className="pointer-events-auto"
            >
              <motion.p
                className={cn(
                  "mx-auto max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base",
                  portrait
                    ? "mt-2 [text-shadow:0_2px_14px_rgba(7,11,20,0.95)] sm:mt-2.5"
                    : "mt-2 sm:mt-4 sm:text-lg",
                )}
                initial={{ opacity: 0, y: 16 }}
                animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={timing(0.4, 0.75)}
              >
                {tagline}
              </motion.p>
            </motion.div>
          ) : null}

          <div className="pointer-events-auto w-full">{children}</div>
        </div>
      </div>

      <motion.a
        href={scrollHref}
        aria-label={scrollLabel}
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400/80 transition-colors hover:text-emerald-300 sm:bottom-5"
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 1 } : { opacity: 0 }}
        transition={timing(1.0, 0.6)}
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.26em]">
          {scrollLabel}
        </span>
        <span
          aria-hidden
          className="path-drawing-scroll-cue block h-6 w-px origin-top bg-gradient-to-b from-emerald-400/75 to-transparent"
        />
      </motion.a>

      <style>{`
        @keyframes path-drawing-scroll-cue {
          0%, 100% { transform: scaleY(1); opacity: 0.65; }
          50% { transform: scaleY(0.5); opacity: 0.2; }
        }
        [data-path-drawing-hero] .path-drawing-scroll-cue {
          animation: path-drawing-scroll-cue 1.8s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-path-drawing-hero] .path-drawing-scroll-cue {
            animation: none;
            opacity: 0.45;
          }
        }
      `}</style>
    </section>
  );
}
