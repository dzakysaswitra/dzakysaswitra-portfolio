"use client";

import { useEffect } from "react";

/**
 * One listener for the whole page: the element under the mouse that carries
 * `data-spot` receives --spot-x / --spot-y (pointer position inside it) and
 * --spot-o (1 while hovered). globals.css turns those into a soft light on
 * cards and on the footer wordmark.
 */
export function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let px = 0;
    let py = 0;
    let hasPointer = false;
    let raf = 0;
    let active: HTMLElement | null = null;

    const update = () => {
      raf = 0;
      if (!hasPointer) return;
      const hit = document.elementFromPoint(px, py);
      const el = hit ? hit.closest<HTMLElement>("[data-spot]") : null;
      if (active && active !== el) active.style.setProperty("--spot-o", "0");
      if (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", `${(px - rect.left).toFixed(1)}px`);
        el.style.setProperty("--spot-y", `${(py - rect.top).toFixed(1)}px`);
        el.style.setProperty("--spot-o", "1");
      }
      active = el;
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      hasPointer = true;
      schedule();
    };

    const onLeave = () => {
      hasPointer = false;
      if (active) active.style.setProperty("--spot-o", "0");
      active = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return null;
}
