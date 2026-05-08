/*
SIMONE-INSPIRED — SECTIONS
- Reusable section wrapper with big ghost title
*/

import { cn } from "@/lib/utils";

export default function Section({
  id,
  title,
  subtitle,
  ghost,
  children,
  className,
}: {
  id: string;
  title: string;
  subtitle?: string;
  ghost?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-14", className)}>
      <div className="relative px-5 md:px-10 lg:px-12">
        <div className="relative py-14 md:py-16">
          {ghost ? (
            <div
              className="pointer-events-none select-none absolute left-0 top-2 text-[56px] md:text-[84px] font-display font-extrabold tracking-tight text-white/5"
              aria-hidden
            >
              {ghost}
            </div>
          ) : null}

          <div className="relative">
            <div className="inline-flex items-center gap-3">
              <div className="h-[3px] w-10 bg-[oklch(0.78_0.16_165)] rounded-full" />
              <div className="font-mono text-[11px] tracking-[0.22em] text-white/60">SECTION</div>
            </div>
            <h2 className="font-display mt-4 text-3xl md:text-4xl tracking-tight">{title}</h2>
            {subtitle ? <p className="mt-3 max-w-3xl text-white/70">{subtitle}</p> : null}
          </div>

          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
