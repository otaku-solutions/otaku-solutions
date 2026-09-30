"use client";

import { useEffect, useRef } from "react";

/**
 * Code layer over the homepage night picture (Figma annotation on 29:14):
 * twinkling stars, a shooting star every ~9s (±25%), 12–20 fireflies over
 * the grass. Nothing is drawn when the visitor prefers reduced motion.
 */
export function HeroSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    type Star = { x: number; y: number; r: number; phase: number; speed: number };
    type Fly = { x: number; y: number; vx: number; vy: number; phase: number };
    let stars: Star[] = [];
    let flies: Fly[] = [];
    let shooting: { x: number; y: number; t: number } | null = null;
    let nextShoot = performance.now() + rand(6750, 11250);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const starCount = Math.round(60 + Math.min(1, w / 1440) * 40);
      stars = Array.from({ length: starCount }, () => ({
        x: rand(0, w), y: rand(0, h * 0.55), r: rand(0.5, 1.4), phase: rand(0, Math.PI * 2), speed: rand(0.6, 1.6),
      }));
      const flyCount = w < 640 ? 12 : 20;
      flies = Array.from({ length: flyCount }, () => ({
        x: rand(0, w), y: rand(h * 0.68, h * 0.97), vx: rand(-0.12, 0.12), vy: rand(-0.06, 0.06), phase: rand(0, Math.PI * 2),
      }));
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(253, 248, 240, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!shooting && now >= nextShoot) {
        shooting = { x: rand(w * 0.35, w * 0.95), y: rand(h * 0.04, h * 0.25), t: now };
        nextShoot = now + rand(6750, 11250);
      }
      if (shooting) {
        const p = (now - shooting.t) / 900;
        if (p >= 1) shooting = null;
        else {
          const len = Math.min(220, w * 0.2);
          const hx = shooting.x - p * len * 1.6, hy = shooting.y + p * len * 0.8;
          const g = ctx.createLinearGradient(hx, hy, hx + len * 0.45, hy - len * 0.22);
          const fade = 1 - p;
          g.addColorStop(0, `rgba(255, 255, 255, ${fade})`);
          g.addColorStop(1, "rgba(185, 181, 230, 0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx + len * 0.45, hy - len * 0.22);
          ctx.stroke();
        }
      }

      for (const f of flies) {
        f.x += f.vx + Math.sin(t * 0.5 + f.phase) * 0.08;
        f.y += f.vy + Math.cos(t * 0.4 + f.phase) * 0.05;
        if (f.x < 0) f.x = w; if (f.x > w) f.x = 0;
        if (f.y < h * 0.66) f.vy = Math.abs(f.vy); if (f.y > h * 0.98) f.vy = -Math.abs(f.vy);
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.3 + f.phase));
        const halo = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 9);
        halo.addColorStop(0, `rgba(236, 248, 190, ${0.55 * pulse})`);
        halo.addColorStop(1, "rgba(236, 248, 190, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(236, 248, 190, ${pulse})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />;
}
