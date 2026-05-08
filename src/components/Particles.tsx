/*
NEON GLASS / PREMIUM NIGHT — PARTICLES
- Lightweight canvas particles (no WebGL)
- Subtle drift + mouse influence
- Respects prefers-reduced-motion
*/

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };

export default function Particles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const count = Math.max(40, Math.min(90, Math.floor((w * h) / 32000)));
    const parts: P[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: 0.6 + Math.random() * 1.7,
      a: 0.12 + Math.random() * 0.22,
    }));

    const mouse = { x: w * 0.5, y: h * 0.35, active: false };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of parts) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (mouse.active && dist < 220) {
          const f = (1 - dist / 220) * 0.04;
          p.vx += dx * f * 0.0009;
          p.vy += dy * f * 0.0009;
        }

        p.x += p.vx;
        p.y += p.vy;

        // wrap
        if (p.x < -30) p.x = w + 30;
        if (p.x > w + 30) p.x = -30;
        if (p.y < -30) p.y = h + 30;
        if (p.y > h + 30) p.y = -30;

        // gentle damping
        p.vx *= 0.995;
        p.vy *= 0.995;

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 18);
        g.addColorStop(0, `rgba(88,214,255,${p.a})`);
        g.addColorStop(0.55, `rgba(167,139,250,${p.a * 0.65})`);
        g.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 18, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={cn("h-full w-full", className)} />;
}
