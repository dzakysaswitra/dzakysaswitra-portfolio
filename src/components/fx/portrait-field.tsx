"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface PortraitDot {
  /** Home position inside the portrait box (px) */
  x: number;
  y: number;
  /** Start position for the post-intro assembly (px) */
  sx: number;
  sy: number;
  /** Halftone radius (px) */
  r: number;
  /** Colour bucket: 0 deep, 1 mid, 2 light, 3 gold accent */
  bucket: 0 | 1 | 2 | 3;
  /** Assembly delay (s) */
  delay: number;
}

export interface IntroBurstDetail {
  points: Array<{ x: number; y: number }>;
}

/**
 * Phases live on the wrapper as data-phase so CSS (globals.css, "Portrait
 * field") owns every visual state:
 * - wait: nothing shown (intro still playing)
 * - assemble: data dots fly in and form the portrait
 * - resolve: the real photo wipes in from the head down, dots fade out
 * - photo: the real photo; a lens under the mouse shows the data-dot version
 * - dots: photo failed to load, the dot portrait stays
 */
type Phase = "wait" | "assemble" | "resolve" | "photo" | "dots";

const BUCKETS: ReadonlyArray<{ fill: string; alpha: number }> = [
  { fill: "#059669", alpha: 0.6 },
  { fill: "#34d399", alpha: 0.88 },
  { fill: "#a7f3d0", alpha: 0.96 },
  { fill: "#fbbf24", alpha: 0.92 },
];

const TAU = Math.PI * 2;
/** Canvas overhang around the box, so assembling dots can fly in from outside it */
const PAD = 140;
const LENS_RADIUS = 96;
const ASSEMBLE_DURATION = 0.9;
const RESOLVE_AT = 1.2;
const RESOLVE_DURATION = 0.9;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function stepForViewport(vw: number): number {
  if (vw >= 1024) return 6;
  if (vw >= 640) return 8;
  return 10;
}

function bucketFor(tone: number, rng: () => number): 0 | 1 | 2 | 3 {
  if (tone >= 0.34 && rng() < 0.025) return 3;
  if (tone < 0.34) return 0;
  if (tone < 0.7) return 1;
  return 2;
}

/** Halftone sampling with the same geometry as CSS object-fit: contain */
function sampleFromImage(
  img: HTMLImageElement,
  boxW: number,
  boxH: number,
  step: number,
): PortraitDot[] {
  const cols = Math.max(8, Math.round(boxW / step));
  const rows = Math.max(8, Math.round(boxH / step));
  const off = document.createElement("canvas");
  off.width = cols;
  off.height = rows;
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return [];

  const iw = img.naturalWidth || boxW;
  const ih = img.naturalHeight || boxH;
  const scale = Math.min(cols / iw, rows / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  octx.clearRect(0, 0, cols, rows);
  octx.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
  const data = octx.getImageData(0, 0, cols, rows).data;

  const cells: Array<{ col: number; row: number; a: number; L: number }> = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = (row * cols + col) * 4;
      const a = data[i + 3] / 255;
      if (a < 0.3) continue;
      const L = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
      cells.push({ col, row, a, L });
    }
  }
  if (cells.length === 0) return [];

  // Auto-level so any photo spreads over the full tone range.
  const sorted = cells.map((c) => c.L).sort((p, q) => p - q);
  const lo = sorted[Math.floor(sorted.length * 0.03)] ?? 0;
  const hi = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.97))] ?? 1;
  const span = Math.max(0.001, hi - lo);

  const cellW = boxW / cols;
  const cellH = boxH / rows;
  const rng = createRng(1337);
  return cells.map((cell) => {
    const tone = Math.pow(clamp((cell.L - lo) / span, 0, 1), 0.85);
    const x = (cell.col + 0.5) * cellW;
    const y = (cell.row + 0.5) * cellH;
    const edge = 0.45 + 0.55 * cell.a;
    return {
      x,
      y,
      sx: x,
      sy: y,
      r: step * (0.12 + 0.4 * Math.pow(tone, 0.75)) * edge,
      bucket: bucketFor(tone, rng),
      delay: (y / boxH) * 0.5 + rng() * 0.3,
    };
  });
}

/** Head-and-shoulders silhouette, used when the photo cannot load */
function sampleSilhouette(boxW: number, boxH: number, step: number): PortraitDot[] {
  const cols = Math.max(8, Math.round(boxW / step));
  const rows = Math.max(8, Math.round(boxH / step));
  const cellW = boxW / cols;
  const cellH = boxH / rows;
  const rng = createRng(2026);
  const dots: PortraitDot[] = [];
  for (let row = 0; row < rows; row++) {
    const ny = (row + 0.5) / rows;
    for (let col = 0; col < cols; col++) {
      const nx = (col + 0.5) / cols;
      const inHead = ((nx - 0.5) / 0.2) ** 2 + ((ny - 0.27) / 0.19) ** 2 <= 1;
      const inNeck = nx >= 0.42 && nx <= 0.58 && ny >= 0.42 && ny <= 0.56;
      const inBody = ny >= 0.52 && Math.abs(nx - 0.5) <= 0.46 * Math.sqrt(clamp((ny - 0.52) / 0.48, 0, 1));
      if (!inHead && !inNeck && !inBody) continue;
      let tone = Math.pow(Math.max(0, 1 - Math.hypot(nx - 0.45, ny - 0.28) / 0.8), 1.1);
      if (inHead) tone = Math.min(1, tone * 1.2 + 0.1);
      tone *= 1 - 0.6 * smoothstep(0.55, 1, ny);
      const x = (col + 0.5) * cellW;
      const y = (row + 0.5) * cellH;
      dots.push({
        x,
        y,
        sx: x,
        sy: y,
        r: step * (0.12 + 0.4 * Math.pow(tone, 0.75)),
        bucket: bucketFor(tone, rng),
        delay: ny * 0.5 + rng() * 0.3,
      });
    }
  }
  return dots;
}

export interface PortraitFieldProps {
  /** Transparent portrait (the bottom fade is baked into its alpha) */
  src?: string;
  /** Starts the dot assembly; false resets it (intro replay) */
  revealed?: boolean;
  alt?: string;
  className?: string;
}

/**
 * Hero portrait. After the intro, data dots assemble into the portrait and
 * the real photo resolves out of them. Afterwards the photo stays, and on
 * mouse devices a lens under the pointer shows the same face as data dots.
 * Idle costs nothing: no animation frame runs unless something moves.
 */
export function PortraitField({
  src = "/profile-hero.webp",
  revealed = true,
  alt = "Dzaky Saswitra",
  className,
}: PortraitFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const revealedRef = useRef(revealed);
  const apiRef = useRef<{ start: () => void; reset: () => void } | null>(null);
  const burstRef = useRef<{ points: Array<{ x: number; y: number }>; at: number } | null>(null);

  revealedRef.current = revealed;

  // Positions of the intro particles at the moment they burst
  useEffect(() => {
    const onBurst = (ev: Event) => {
      const detail = (ev as CustomEvent<IntroBurstDetail>).detail;
      if (detail?.points?.length) {
        burstRef.current = { points: detail.points, at: performance.now() };
      }
    };
    window.addEventListener("intro:burst", onBurst);
    return () => window.removeEventListener("intro:burst", onBurst);
  }, []);

  useEffect(() => {
    if (revealed) apiRef.current?.start();
    else apiRef.current?.reset();
  }, [revealed]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const photo = imgRef.current;
    if (!wrap || !canvas || !photo) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let disposed = false;
    let phase: Phase = "wait";
    let boxW = 0;
    let boxH = 0;
    let dots: PortraitDot[] = [];
    let sample: HTMLImageElement | null = null;
    let photoFailed = false;
    let photoReady = false;
    let wantStart = false;
    let raf = 0;
    let t0 = 0;
    let resolveT0 = 0;

    const setPhase = (next: Phase) => {
      phase = next;
      wrap.dataset.phase = next;
      if (next === "photo" && finePointer) {
        wrap.dataset.cursor = "lens";
        wrap.dataset.cursorSize = String(LENS_RADIUS * 2);
      } else {
        delete wrap.dataset.cursor;
        delete wrap.dataset.cursorSize;
      }
    };

    const drawDots = (t: number) => {
      ctx.clearRect(0, 0, boxW + PAD * 2, boxH + PAD * 2);
      if (dots.length === 0) return;
      for (let b = 0; b < BUCKETS.length; b++) {
        ctx.fillStyle = BUCKETS[b].fill;
        ctx.globalAlpha = BUCKETS[b].alpha;
        ctx.beginPath();
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          if (d.bucket !== b) continue;
          const q = clamp((t - d.delay) / ASSEMBLE_DURATION, 0, 1);
          if (q <= 0) continue;
          const e = 1 - Math.pow(1 - q, 3);
          const x = d.sx + (d.x - d.sx) * e + PAD;
          const y = d.sy + (d.y - d.sy) * e + PAD;
          const rad = d.r * (q < 1 ? 0.35 + 0.65 * Math.min(1, q * 1.35) : 1);
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, TAU);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const settle = () => {
      window.cancelAnimationFrame(raf);
      raf = 0;
      wrap.style.setProperty("--wipe", "1");
      drawDots(99);
      setPhase(photoFailed ? "dots" : "photo");
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      const t = (now - t0) / 1000;
      drawDots(t);

      if (phase === "assemble" && t >= RESOLVE_AT) {
        if (photoFailed) {
          settle();
          return;
        }
        if (photoReady) {
          setPhase("resolve");
          resolveT0 = now;
        }
      }
      if (phase === "resolve") {
        const w = clamp((now - resolveT0) / 1000 / RESOLVE_DURATION, 0, 1);
        const eased = w < 0.5 ? 2 * w * w : 1 - Math.pow(-2 * w + 2, 2) / 2;
        wrap.style.setProperty("--wipe", eased.toFixed(4));
        if (w >= 1) {
          settle();
          return;
        }
      }
      raf = window.requestAnimationFrame(frame);
    };

    const assignStarts = () => {
      const rect = wrap.getBoundingClientRect();
      const k = rect.width > 0 ? boxW / rect.width : 1;
      const burst = burstRef.current;
      const useBurst = Boolean(burst && performance.now() - burst.at < 2500 && burst.points.length);
      const rng = createRng(9001);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (useBurst && burst) {
          const pt = burst.points[i % burst.points.length];
          d.sx = (pt.x - rect.left) * k + (rng() - 0.5) * 28;
          d.sy = (pt.y - rect.top) * k + (rng() - 0.5) * 28;
        } else {
          d.sx = (rng() - 0.5) * (boxW + PAD * 1.8) + boxW / 2;
          d.sy = (rng() - 0.5) * (boxH + PAD * 1.4) + boxH / 2;
        }
      }
    };

    const start = () => {
      wantStart = true;
      if (disposed || phase !== "wait" || dots.length === 0) return;
      if (reduced) {
        settle();
        return;
      }
      assignStarts();
      wrap.style.setProperty("--wipe", "0");
      setPhase("assemble");
      t0 = performance.now();
      if (!raf) raf = window.requestAnimationFrame(frame);
    };

    const reset = () => {
      wantStart = false;
      window.cancelAnimationFrame(raf);
      raf = 0;
      wrap.style.setProperty("--wipe", "0");
      ctx.clearRect(0, 0, boxW + PAD * 2, boxH + PAD * 2);
      setPhase("wait");
    };

    apiRef.current = { start, reset };

    const rebuild = () => {
      const w = wrap.offsetWidth;
      const h = wrap.offsetHeight;
      if (w < 10 || h < 10) return;
      boxW = w;
      boxH = h;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.round(boxW + PAD * 2);
      const ch = Math.round(boxH + PAD * 2);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      canvas.style.width = `${cw}px`;
      canvas.style.height = `${ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = stepForViewport(window.innerWidth);
      if (sample) dots = sampleFromImage(sample, boxW, boxH, step);
      else if (photoFailed) dots = sampleSilhouette(boxW, boxH, step);
      else return;
      if (dots.length === 0) dots = sampleSilhouette(boxW, boxH, step);

      if (phase === "wait") {
        if (wantStart || revealedRef.current) start();
      } else {
        // A resize mid-animation jumps straight to the finished state.
        settle();
      }
    };

    // The <img> shows the photo; a second Image feeds the dot sampler (same cached file).
    const loader = new Image();
    loader.decoding = "async";
    loader.onload = () => {
      if (disposed) return;
      sample = loader;
      rebuild();
    };
    loader.onerror = () => {
      if (disposed) return;
      photoFailed = true;
      rebuild();
    };
    loader.src = src;

    const onPhotoReady = () => {
      photoReady = true;
    };
    const onPhotoError = () => {
      photoFailed = true;
    };
    if (photo.complete && photo.naturalWidth > 0) photoReady = true;
    photo.addEventListener("load", onPhotoReady);
    photo.addEventListener("error", onPhotoError);

    // ---- Lens: eased circle that follows the mouse (CSS masks read --lx/--ly/--lr) ----
    const lens = { x: -999, y: -999, r: 0, tx: -999, ty: -999, tr: 0 };
    let lensRaf = 0;
    let lensLast = 0;

    const applyLens = () => {
      wrap.style.setProperty("--lx", `${lens.x.toFixed(1)}px`);
      wrap.style.setProperty("--ly", `${lens.y.toFixed(1)}px`);
      wrap.style.setProperty("--lr", `${Math.max(0, lens.r).toFixed(1)}px`);
    };

    const lensTick = (now: number) => {
      lensRaf = 0;
      if (disposed) return;
      const dt = Math.min(1 / 30, (now - lensLast) / 1000 || 1 / 60);
      lensLast = now;
      const kp = reduced ? 1 : 1 - Math.exp(-dt / 0.08);
      const kr = reduced ? 1 : 1 - Math.exp(-dt / 0.14);
      lens.x += (lens.tx - lens.x) * kp;
      lens.y += (lens.ty - lens.y) * kp;
      lens.r += (lens.tr - lens.r) * kr;
      const moving =
        Math.abs(lens.tx - lens.x) > 0.1 ||
        Math.abs(lens.ty - lens.y) > 0.1 ||
        Math.abs(lens.tr - lens.r) > 0.1;
      if (!moving) {
        lens.x = lens.tx;
        lens.y = lens.ty;
        lens.r = lens.tr;
      }
      applyLens();
      if (moving) lensRaf = window.requestAnimationFrame(lensTick);
    };

    const kickLens = () => {
      if (lensRaf || disposed) return;
      lensLast = performance.now();
      lensRaf = window.requestAnimationFrame(lensTick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || phase !== "photo") return;
      const rect = wrap.getBoundingClientRect();
      // Mask coordinates are in the element's own (unscaled) pixels.
      const k = rect.width > 0 ? wrap.offsetWidth / rect.width : 1;
      const x = (e.clientX - rect.left) * k;
      const y = (e.clientY - rect.top) * k;
      if (lens.r < 0.5) {
        lens.x = x;
        lens.y = y;
      }
      lens.tx = x;
      lens.ty = y;
      lens.tr = LENS_RADIUS;
      kickLens();
    };

    const onPointerLeave = () => {
      lens.tr = 0;
      kickLens();
    };

    const ro = new ResizeObserver(() => rebuild());
    ro.observe(wrap);
    if (finePointer) {
      wrap.addEventListener("pointermove", onPointerMove, { passive: true });
      wrap.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      disposed = true;
      apiRef.current = null;
      window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(lensRaf);
      ro.disconnect();
      photo.removeEventListener("load", onPhotoReady);
      photo.removeEventListener("error", onPhotoError);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [src]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={alt}
      className={cn("portrait-field relative mx-auto aspect-[4/5] touch-pan-y select-none", className)}
    >
      <span aria-hidden="true" className="portrait-field__backlight" />
      <canvas ref={canvasRef} aria-hidden="true" className="portrait-field__dots" />
      {/* eslint-disable-next-line @next/next/no-img-element -- canvas sampling needs the raw file, not an optimized variant */}
      <img
        ref={imgRef}
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        fetchPriority="high"
        className="portrait-field__photo"
      />
    </div>
  );
}
