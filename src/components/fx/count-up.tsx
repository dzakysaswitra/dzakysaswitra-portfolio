"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type CountUpProps = {
  /** Display value such as "667,981", "79.3%", "KS ≥ 0.5270" (en) or "667.981", "0,5270" (id). */
  value: string;
  /** Number style of `value`: en uses 1,234.5 and id uses 1.234,5. */
  locale?: "en" | "id";
  className?: string;
  /** Seconds. */
  duration?: number;
};

const SEPARATORS = {
  en: { group: ",", decimal: "." },
  id: { group: ".", decimal: "," },
} as const;

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Counts the first number inside `value` up from zero the first time it
 * scrolls into view, keeping its prefix, suffix, decimals and thousands
 * separators. The real text keeps its width while an overlay counts.
 */
export function CountUp({ value, locale = "en", className, duration = 1.4 }: CountUpProps) {
  const realRef = useRef<HTMLSpanElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const real = realRef.current;
    const overlay = overlayRef.current;
    if (!real || !overlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { group, decimal } = SEPARATORS[locale];
    const pattern = new RegExp(
      `^(.*?)(\\d[\\d${escape(group)}]*(?:${escape(decimal)}\\d+)?)(.*)$`,
    );
    const match = pattern.exec(value);
    if (!match) return;
    const [, prefix, digits, suffix] = match;
    const [wholePart, fracPart = ""] = digits.split(decimal);
    const target = Number.parseFloat(`${wholePart.split(group).join("")}.${fracPart || "0"}`);
    if (!Number.isFinite(target) || target === 0) return;

    const decimals = fracPart.length;
    const grouped = wholePart.includes(group);
    const format = (n: number) => {
      const [whole, frac] = n.toFixed(decimals).split(".");
      const w = grouped ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, group) : whole;
      return frac ? `${w}${decimal}${frac}` : w;
    };

    let raf = 0;
    const run = () => {
      const start = performance.now();
      real.style.visibility = "hidden";
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / (duration * 1000));
        const eased = 1 - Math.pow(1 - p, 4);
        overlay.textContent = `${prefix}${format(target * eased)}${suffix}`;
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
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(real);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(raf);
      overlay.textContent = "";
      real.style.visibility = "";
    };
  }, [value, locale, duration]);

  return (
    <span className={cn("relative inline-block", className)}>
      <span ref={realRef}>{value}</span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 whitespace-nowrap"
      />
    </span>
  );
}
