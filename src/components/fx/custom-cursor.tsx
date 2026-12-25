"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], [role='tab'], summary, select, label";
const TEXT_ENTRY = "input, textarea, [contenteditable='true']";
const RING_SIZE = 36;

/**
 * Dot + trailing ring that replace the native pointer on mouse devices.
 * Modes come from the element under the pointer:
 * - links and buttons grow the ring (gold) and shrink the dot;
 * - data-cursor="view" turns the ring into a disc with data-cursor-label;
 * - data-cursor="lens" sizes the ring to data-cursor-size (px), the hero lens edge;
 * - text fields hand control back to the native caret.
 */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !dot || !ring || !label) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reducedQuery.matches) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    const pos = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200 };
    let raf = 0;
    let last = 0;
    let visible = false;
    let scrollTimer = 0;

    const applyMode = (el: Element | null) => {
      let mode = "default";
      let text = "";
      let lens = 1;
      if (el) {
        const tagged = el.closest<HTMLElement>("[data-cursor]");
        const interactive = el.closest(INTERACTIVE);
        if (el.closest(TEXT_ENTRY)) {
          mode = "text";
        } else if (tagged && !(interactive && tagged !== interactive && tagged.contains(interactive))) {
          mode = tagged.dataset.cursor ?? "default";
          text = tagged.dataset.cursorLabel ?? "";
          const size = Number(tagged.dataset.cursorSize);
          if (Number.isFinite(size) && size > 0) lens = size / RING_SIZE;
        } else if (interactive) {
          mode = "link";
        }
      }
      if (root.dataset.mode !== mode) root.dataset.mode = mode;
      if (label.textContent !== text) label.textContent = text;
      root.style.setProperty("--cursor-lens", lens.toFixed(3));
    };

    const tick = (now: number) => {
      const dt = Math.min(1 / 30, (now - last) / 1000 || 1 / 60);
      last = now;
      const k = 1 - Math.exp(-dt / 0.08);
      ringPos.x += (pos.x - ringPos.x) * k;
      ringPos.y += (pos.y - ringPos.y) * k;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x.toFixed(2)}px, ${ringPos.y.toFixed(2)}px, 0)`;
      if (Math.abs(pos.x - ringPos.x) > 0.1 || Math.abs(pos.y - ringPos.y) > 0.1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = window.requestAnimationFrame(tick);
    };

    const show = (state: boolean) => {
      if (visible === state) return;
      visible = state;
      root.dataset.visible = state ? "1" : "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        applyMode(e.target instanceof Element ? e.target : null);
        show(true);
      }
      kick();
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      applyMode(e.target instanceof Element ? e.target : null);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") root.dataset.down = "1";
    };
    const onUp = () => {
      delete root.dataset.down;
    };
    const onLeave = () => show(false);

    const onScroll = () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        if (visible) applyMode(document.elementFromPoint(pos.x, pos.y));
      }, 70);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onLeave);
    html.addEventListener("mouseleave", onLeave);

    return () => {
      html.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(raf);
      window.clearTimeout(scrollTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onLeave);
      html.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="cursor-root" data-mode="default" data-visible="0">
      <div ref={ringRef} className="cursor-pos">
        <div className="cursor-ring" />
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-pos">
        <div className="cursor-dot" />
      </div>
    </div>
  );
}
