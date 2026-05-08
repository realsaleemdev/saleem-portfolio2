/*
NEON GLASS / PREMIUM NIGHT — CUSTOM CURSOR
- Two-layer cursor (dot + halo)
- States based on data-cursor attribute
*/

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CursorState = "default" | "link" | "drag" | "view";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const pos = useRef({ x: 0, y: 0 });
  const halo = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  const sizes = useMemo(
    () =>
      ({
        default: { dot: 6, halo: 42, blur: 18, scale: 1 },
        link: { dot: 7, halo: 58, blur: 26, scale: 1.1 },
        drag: { dot: 7, halo: 72, blur: 30, scale: 1.15 },
        view: { dot: 7, halo: 64, blur: 28, scale: 1.1 },
      }) satisfies Record<CursorState, { dot: number; halo: number; blur: number; scale: number }>,
    []
  );

  useEffect(() => {
    const coarse = window.matchMedia?.("(pointer: coarse)")?.matches;
    if (coarse) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const onOver = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const t = el.closest<HTMLElement>("[data-cursor]")?.dataset.cursor as CursorState | undefined;
      setState(t || "default");
    };

    const onDown = () => setState((s) => (s === "link" ? "drag" : s));
    const onUp = () => setState((s) => (s === "drag" ? "link" : s));

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    const tick = () => {
      // lerp halo for smoother feel
      halo.current.x += (pos.current.x - halo.current.x) * 0.16;
      halo.current.y += (pos.current.y - halo.current.y) * 0.16;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  const s = sizes[state];

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <div
        className={cn(
          "absolute rounded-full",
          "bg-white/80 mix-blend-difference",
          "transition-[width,height] duration-200"
        )}
        style={{
          width: s.dot,
          height: s.dot,
          transform: `translate3d(${pos.current.x - s.dot / 2}px, ${pos.current.y - s.dot / 2}px, 0)`,
        }}
      />

      <div
        className={cn(
          "absolute rounded-full",
          "opacity-90",
          "transition-[width,height,filter,opacity] duration-250"
        )}
        style={{
          width: s.halo,
          height: s.halo,
          transform: `translate3d(${halo.current.x - s.halo / 2}px, ${halo.current.y - s.halo / 2}px, 0) scale(${s.scale})`,
          filter: `blur(${s.blur}px)`,
          background:
            "radial-gradient(circle at 30% 30%, rgba(88,214,255,.55), rgba(167,139,250,.38), rgba(0,0,0,0) 70%)",
        }}
      />

      {/* label */}
      <div
        className={cn(
          "absolute -translate-x-1/2 -translate-y-1/2",
          "rounded-full px-2 py-1 text-[10px] font-mono tracking-wide",
          "text-white/80 bg-black/40 border border-white/10",
          "backdrop-blur-md",
          state === "default" && "opacity-0",
          state !== "default" && "opacity-100"
        )}
        style={{
          transform: `translate3d(${halo.current.x + s.halo * 0.65}px, ${halo.current.y + s.halo * 0.45}px, 0)`,
        }}
      >
        {state === "link" ? "OPEN" : state === "drag" ? "DRAG" : state === "view" ? "VIEW" : ""}
      </div>
    </div>
  );
}
