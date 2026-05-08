/*
SIMONE-INSPIRED — SIDEBAR
- Fixed left sidebar on desktop
- Highlights active section via scrollspy
*/

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import profileRaw from "@/assets/profile-raw.jpg";
import { socials, person } from "@/content/portfolio";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "services", label: "What I Do" },
  { id: "resume", label: "Resume" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

export default function Sidebar({
  activeId,
  onNav,
}: {
  activeId: string;
  onNav: (id: string) => void;
}) {
  const socialsList = useMemo(
    () => [
      { label: "LinkedIn", href: socials.linkedin },
      { label: "WhatsApp", href: socials.whatsapp },
      { label: "Email", href: socials.email },
      { label: "Facebook", href: socials.facebook },
    ],
    []
  );

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[300px] bg-black/55 backdrop-blur-2xl border-r border-white/10 sidebar-shadow z-30">
      <div className="flex h-full w-full flex-col px-8 py-10">
        <button
          onClick={() => onNav("home")}
          className="text-left group"
          data-cursor="link"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,180,.55),rgba(0,0,0,0)_65%)] blur-md opacity-70" />
              <img
                src={profileRaw}
                alt="Profile"
                className="relative h-16 w-16 rounded-full object-cover border border-white/20"
              />
            </div>
            <div>
              <div className="font-display text-lg leading-tight">{person.name}</div>
              <div className="text-xs text-white/60">{person.role}</div>
            </div>
          </div>
        </button>

        <nav className="mt-10 flex-1">
          <ul className="space-y-2">
            {items.map((it) => {
              const active = activeId === it.id;
              return (
                <li key={it.id}>
                  <button
                    onClick={() => onNav(it.id)}
                    data-cursor="link"
                    className={cn(
                      "w-full text-left rounded-lg px-4 py-2.5 text-sm transition",
                      "border border-transparent",
                      active
                        ? "bg-white/8 border-white/12 text-white"
                        : "text-white/70 hover:text-white hover:bg-white/6"
                    )}
                  >
                    <span className={cn("inline-flex items-center gap-3")}
                      ><span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          active ? "bg-[oklch(0.78_0.16_165)]" : "bg-white/30"
                        )}
                      />
                      {it.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8">
          <div className="hairline mb-5 opacity-60" />
          <div className="flex flex-wrap gap-2">
            {socialsList.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor="link"
                className="rounded-full px-3 py-1.5 text-[11px] border border-white/14 bg-white/5 hover:bg-white/10 text-white/80"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0] || "home");

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-20% 0px -55% 0px",
      }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids.join("|")]);

  return active;
}
