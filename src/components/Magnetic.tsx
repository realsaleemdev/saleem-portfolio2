/*
NEON GLASS / PREMIUM NIGHT — MAGNETIC
- Slightly pulls elements toward pointer
- Use on buttons / key links for premium feel
*/

import { useEffect, useRef } from "react";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export default function Magnetic({
  children,
  className,
  strength = 18,
}: PropsWithChildren<{ className?: string; strength?: number }>) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduceMotion) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const nx = dx / Math.max(1, r.width / 2);
      const ny = dy / Math.max(1, r.height / 2);
      tx = nx * strength;
      ty = ny * strength;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      el.style.transform = "translate3d(0,0,0)";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
