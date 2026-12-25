"use client";

import { useEffect, useRef } from "react";

/**
 * Page-wide "stochastic constellation field":
 * - Layered data-nodes drift along a smooth curl-like flow field with crisp
 *   luminous trails and multi-depth scroll parallax.
 * - Around the pointer (or a gently wandering focus point when idle), nearby
 *   nodes connect via delicate proximity edges — forming a live statistical
 *   graph / constellation that swirls subtly with cursor motion.
 * - Clicking empty space sends an expanding shockwave ripple across the field.
 * - Automatically pauses when hidden or when a modal is open, adapts particle
 *   count on slower devices, and renders a crisp static field under reduced motion.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  tone: number;
  depth: number;
  age: number;
  life: number;
}

interface LitNode {
  x: number;
  y: number;
  lit: number;
  tone: number;
}

interface Ripple {
  x: number;
  y: number;
  age: number;
}

const TONES: Array<[number, number, number]> = [
  [16, 185, 129],  // emerald #10b981
  [52, 211, 153],  // mint #34d399
  [226, 232, 240], // crisp starlight slate-200 #e2e8f0
  [245, 158, 11],  // quant gold #f59e0b
];

const TAU = Math.PI * 2;
const WELL_RADIUS = 250;
const LINK_DIST = 118;
const LINK_DIST2 = LINK_DIST * LINK_DIST;
const MAX_LIT_LINKS = 44;
const SWIRL = 390;
const PULL = 135;
const RIPPLE_SPEED = 540;
const RIPPLE_LIFE = 0.95;
const TRAIL_FADE = 0.22;
const IDLE_AFTER = 3.2;
const NO_RIPPLE =
  "a, button, input, textarea, select, label, [role='tab'], [role='dialog'], [data-no-ripple]";

export function BackgroundField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    if (!canvas || !glow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let time = Math.random() * 100;
    let slowFrames = 0;
    let frameCount = 0;

    const particles: Particle[] = [];
    const litNodes: LitNode[] = [];
    const ripples: Ripple[] = [];
    const well = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      strength: 0,
      lastInput: -100,
      inside: false,
    };
    let lastScroll = window.scrollY;
    let pendingScroll = 0;

    const pickTone = () => {
      const r = Math.random();
      if (r < 0.34) return 0; // emerald
      if (r < 0.62) return 1; // mint
      if (r < 0.80) return 2; // crisp starlight white-slate
      return 3;               // quant gold
    };

    const reset = (p: Particle, fresh: boolean) => {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = 0;
      p.vy = 0;
      p.size = 0.85 + Math.random() * 1.45;
      p.tone = pickTone();
      p.depth = Math.random();
      p.life = 8 + Math.random() * 10;
      p.age = fresh ? Math.random() * p.life : 0;
    };

    const makeParticle = (): Particle => {
      const p: Particle = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 1,
        tone: 0,
        depth: 0,
        age: 0,
        life: 1,
      };
      reset(p, true);
      return p;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.round(
        Math.min(340, Math.max(120, (width * height) / 4200)),
      );
      while (particles.length < target) particles.push(makeParticle());
      if (particles.length > target) particles.length = target;
      for (const p of particles) {
        if (p.x > width || p.y > height) reset(p, true);
      }
      if (!well.inside) {
        well.x = well.tx = width * 0.5;
        well.y = well.ty = height * 0.46;
      }
      if (reduced) draw(0, false);
    };

    const flowAngle = (x: number, y: number, t: number) => {
      const s = 0.0032;
      return (
        Math.sin(x * s + t * 0.09) * 1.45 +
        Math.cos(y * s * 1.24 - t * 0.07) * 1.45 +
        Math.sin((x - y) * s * 0.55 + t * 0.05) * 1.0
      );
    };

    const draw = (dt: number, animate: boolean) => {
      if (animate) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = `rgba(0, 0, 0, ${TRAIL_FADE})`;
        ctx.fillRect(0, 0, width, height);
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, width, height);
      }
      ctx.globalCompositeOperation = "lighter";

      const scrollShift = pendingScroll;
      pendingScroll = 0;
      const steer = 1 - Math.exp(-dt / 0.9);
      const radius2 = WELL_RADIUS * WELL_RADIUS;
      litNodes.length = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let lit = 0;

        if (animate) {
          p.age += dt;
          if (p.age >= p.life) reset(p, false);

          const a = flowAngle(p.x, p.y, time);
          const speed = 16 + p.depth * 28;
          p.vx += (Math.cos(a) * speed - p.vx) * steer;
          p.vy += (Math.sin(a) * speed - p.vy) * steer;

          const dx = well.x - p.x;
          const dy = well.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (well.strength > 0.01 && d2 < radius2) {
            const d = Math.sqrt(d2) + 0.001;
            const fall = 1 - d / WELL_RADIUS;
            const f = fall * fall * well.strength;
            const nx = dx / d;
            const ny = dy / d;
            const pull = d < 36 ? -PULL * 2.2 : PULL;
            p.vx += (-ny * SWIRL + nx * pull) * f * dt;
            p.vy += (nx * SWIRL + ny * pull) * f * dt;
            lit = fall * well.strength;
          }

          for (let r = 0; r < ripples.length; r++) {
            const ripple = ripples[r];
            const rx = p.x - ripple.x;
            const ry = p.y - ripple.y;
            const rd = Math.sqrt(rx * rx + ry * ry) + 0.001;
            const band = Math.abs(rd - ripple.age * RIPPLE_SPEED);
            if (band < 74) {
              const k = (1 - band / 74) * (1 - ripple.age / RIPPLE_LIFE);
              p.vx += (rx / rd) * k * 1050 * dt;
              p.vy += (ry / rd) * k * 1050 * dt;
              if (k > lit) lit = k;
            }
          }

          p.x += p.vx * dt;
          p.y += p.vy * dt - scrollShift * (0.14 + p.depth * 0.42);

          if (p.x < -12) p.x += width + 24;
          else if (p.x > width + 12) p.x -= width + 24;
          if (p.y < -12) p.y += height + 24;
          else if (p.y > height + 12) p.y -= height + 24;
        } else {
          // Static constellation highlight around center for reduced motion
          const dx = width * 0.5 - p.x;
          const dy = height * 0.46 - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < radius2) {
            lit = (1 - Math.sqrt(d2) / WELL_RADIUS) * 0.7;
          }
        }

        const fadeIn = Math.min(1, p.age / 1.2);
        const fadeOut = Math.min(1, (p.life - p.age) / 1.6);
        const lifeAlpha = animate ? Math.max(0, Math.min(fadeIn, fadeOut)) : 1;
        const alpha = Math.min(
          0.95,
          (0.2 + p.depth * 0.34 + lit * 0.48) * lifeAlpha,
        );
        if (alpha < 0.02) continue;

        if (lit > 0.14 && litNodes.length < MAX_LIT_LINKS) {
          litNodes.push({ x: p.x, y: p.y, lit, tone: p.tone });
        }

        const [r, g, b] = TONES[p.tone];
        const mix = lit * 0.42;
        const cr = (r + (255 - r) * mix) | 0;
        const cg = (g + (255 - g) * mix) | 0;
        const cb = (b + (255 - b) * mix) | 0;
        const rad = p.size * (0.78 + p.depth * 0.52) * (1 + lit * 0.95);

        // Soft outer halo on foreground star-nodes for genuine 3D bokeh depth
        if (p.depth > 0.84 || lit > 0.45) {
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad * 2.5, 0, TAU);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, TAU);
        ctx.fill();
      }

      // Live quantitative proximity constellation around pointer / wandering well
      if (litNodes.length > 1) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < litNodes.length; i++) {
          const a = litNodes[i];
          for (let j = i + 1; j < litNodes.length; j++) {
            const b = litNodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            if (d2 >= LINK_DIST2) continue;
            const proximity = 1 - Math.sqrt(d2) / LINK_DIST;
            const lineAlpha = proximity * Math.min(a.lit, b.lit) * 0.42;
            if (lineAlpha < 0.025) continue;
            const isGoldEdge = a.tone === 3 || b.tone === 3;
            ctx.strokeStyle = isGoldEdge
              ? `rgba(251, 191, 36, ${lineAlpha.toFixed(3)})`
              : `rgba(52, 211, 153, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (animate) {
        for (let r = ripples.length - 1; r >= 0; r--) {
          const ripple = ripples[r];
          const fade = 1 - ripple.age / RIPPLE_LIFE;
          ctx.strokeStyle = `rgba(52, 211, 153, ${(0.36 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.age * RIPPLE_SPEED, 0, TAU);
          ctx.stroke();
          ripple.age += dt;
          if (ripple.age >= RIPPLE_LIFE) ripples.splice(r, 1);
        }
      }

      glow.style.transform = `translate3d(${(well.x - 340).toFixed(1)}px, ${(well.y - 340).toFixed(1)}px, 0)`;
      glow.style.opacity = (well.strength * (well.inside ? 1 : 0.65)).toFixed(3);
    };

    const updateWell = (dt: number) => {
      const idle = !well.inside || time - well.lastInput > IDLE_AFTER;
      if (idle) {
        well.tx = width * 0.5 + Math.sin(time * 0.19) * width * 0.34;
        well.ty = height * 0.48 + Math.sin(time * 0.127 + 1.3) * height * 0.3;
      }
      const follow = 1 - Math.exp(-dt / (idle ? 0.9 : 0.12));
      well.x += (well.tx - well.x) * follow;
      well.y += (well.ty - well.y) * follow;
      const targetStrength = idle ? 0.65 : 1;
      well.strength +=
        (targetStrength - well.strength) * (1 - Math.exp(-dt / 0.5));
    };

    const frame = (now: number) => {
      raf = window.requestAnimationFrame(frame);
      const dt = Math.min(1 / 30, (now - last) / 1000 || 1 / 60);
      last = now;
      if (document.documentElement.dataset.modalOpen === "1") return;

      time += dt;
      updateWell(dt);
      draw(dt, true);

      // Adaptive quality: thin the field on devices that cannot hold ~40 fps.
      frameCount++;
      if (dt > 0.026) slowFrames++;
      if (frameCount >= 90) {
        if (slowFrames > 45 && particles.length > 160) {
          particles.length = Math.floor(particles.length * 0.8);
        }
        frameCount = 0;
        slowFrames = 0;
      }
    };

    const start = () => {
      if (raf) return;
      if (reduced) {
        draw(0, false);
        return;
      }
      last = performance.now();
      raf = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      well.tx = e.clientX;
      well.ty = e.clientY;
      if (!well.inside && e.pointerType === "mouse") {
        well.x = e.clientX;
        well.y = e.clientY;
      }
      well.inside = true;
      well.lastInput = time;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      const target = e.target;
      if (target instanceof Element && target.closest(NO_RIPPLE)) return;
      ripples.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (ripples.length > 4) ripples.shift();
      well.lastInput = time;
    };

    const onLeave = () => {
      well.inside = false;
    };

    const onScroll = () => {
      const y = window.scrollY;
      pendingScroll += y - lastScroll;
      lastScroll = y;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      stop();
      start();
    };

    resize();
    start();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle precision coordinate matrix behind the living constellation */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.32) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient deep obsidian-emerald & warm-gold atmospheric washes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 14% 28%, rgba(16, 185, 129, 0.08), transparent 68%), radial-gradient(ellipse 50% 42% at 86% 68%, rgba(245, 158, 11, 0.06), transparent 68%)",
        }}
      />

      {/* Soft interactive pointer aura */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-[680px] w-[680px] rounded-full opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, rgba(16, 185, 129, 0.16) 0%, rgba(52, 211, 153, 0.06) 34%, transparent 64%)",
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
