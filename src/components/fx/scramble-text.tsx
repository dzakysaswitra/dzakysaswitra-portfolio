"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const GLYPHS = "01<>/[]{}#%=+*-_";

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** Milliseconds until the last character settles. */
  duration?: number;
};

/**
 * Monospace label that decodes from random glyphs, left to right, when it
 * first scrolls into view or when its text changes while visible (EN/ID switch).
 * React owns the real text; the scramble is drawn on an overlay so the DOM
 * React manages is never rewritten.
 */
export function ScrambleText({ text, className, duration = 620 }: ScrambleTextProps) {
  const realRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const real = realRef.current;
    const overlay = overlayRef.current;
    if (!real || !overlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(text);
    let raf = 0;

    const run = () => {
      const start = performance.now();
      real.style.visibility = "hidden";
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const settled = Math.floor(p * chars.length);
        let out = "";
        for (let i = 0; i < chars.length; i++) {
          const c = chars[i];
          out += i < settled || c === " " || c === "·" ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        overlay.textContent = out;
        if (p < 1) {
          raf = window.requestAnimationFrame(tick);
        } else {
          overlay.textContent = "";
          real.style.visibility = "";
        }
      };
      raf = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry?.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(real);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
      overlay.textContent = "";
      real.style.visibility = "";
    };
  }, [text, duration]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span ref={realRef}>{text}</span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />
    </span>
  );
}
