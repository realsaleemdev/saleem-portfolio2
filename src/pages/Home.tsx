/*
SIMONE-INSPIRED — HOME PAGE
- Sidebar layout + full-screen hero
- Sections: Home, About, Services(What I Do), Resume, Portfolio, Contact
*/

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import Backdrop from "@/components/Backdrop";
import CustomCursor from "@/components/CustomCursor";
import Sidebar, { useScrollSpy } from "@/components/Sidebar";
import Section from "@/components/Section";
import Magnetic from "@/components/Magnetic";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { experience, person, projects, skills, socials } from "@/content/portfolio";

interface HomeProps {
  targetSection?: string;
}

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as any } },
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home({ targetSection }: HomeProps) {
  // Sync scroll with hash-route (/about → #about)
  useEffect(() => {
    if (!targetSection) return;
    setTimeout(() => scrollToId(targetSection), 60);
  }, [targetSection]);

  const ids = useMemo(
    () => ["home", "about", "services", "resume", "portfolio", "contact"],
    []
  );
  const activeId = useScrollSpy(ids);

  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  const rest = useMemo(() => projects.filter((p) => !p.featured), []);

  // Mobile drawer state (simple)
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <div className="relative min-h-screen no-cursor">
      <Backdrop />
      <CustomCursor />
      <Sidebar
        activeId={activeId}
        onNav={(id) => {
          setMobileNav(false);
          scrollToId(id);
        }}
      />

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="px-5 py-3 flex items-center justify-between">
          <button
            className="font-display text-white/90"
            data-cursor="link"
            onClick={() => scrollToId("home")}
          >
            {person.name.split(" ")[0]}
            <span className="text-white/40">.</span>
          </button>
          <button
            className="rounded-lg px-3 py-2 text-sm border border-white/14 bg-white/5 text-white/80"
            data-cursor="link"
            onClick={() => setMobileNav((v) => !v)}
          >
            Menu
          </button>
        </div>

        {mobileNav ? (
          <div className="px-5 pb-4">
            <div className="grid grid-cols-2 gap-2">
              {ids.map((id) => (
                <button
                  key={id}
                  data-cursor="link"
                  onClick={() => {
                    setMobileNav(false);
                    scrollToId(id);
                  }}
                  className="rounded-lg px-3 py-2 text-sm border border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                >
                  {id === "home"
                    ? "Home"
                    : id === "about"
                      ? "About"
                      : id === "services"
                        ? "What I Do"
                        : id === "resume"
                          ? "Resume"
                          : id === "portfolio"
                            ? "Portfolio"
                            : "Contact"}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      {/* Main content area */}
      <div className="relative lg:ml-[300px]">
        {/* HERO */}
        <section id="home" className="min-h-[92vh] flex items-center">
          <div className="relative w-full px-5 md:px-10 lg:px-12 py-16 md:py-20">
            <div className="max-w-3xl">
              <motion.p
                variants={fade}
                initial="hidden"
                animate="show"
                className="font-mono text-[11px] tracking-[0.22em] text-white/60"
              >
                WELCOME
              </motion.p>

              <motion.h1
                variants={fade}
                initial="hidden"
                animate="show"
                className="font-display mt-4 text-4xl md:text-6xl leading-[1.03] tracking-tight"
              >
                I’m <span className="accent accent-underline">Muhammad Saleem</span>,
                <br className="hidden md:block" /> a Full Stack Developer.
              </motion.h1>

              <motion.p
                variants={fade}
                initial="hidden"
                animate="show"
                className="mt-5 text-white/70 text-base md:text-lg"
              >
                {person.summary}
              </motion.p>

              <motion.div
                variants={fade}
                initial="hidden"
                animate="show"
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Magnetic>
                  <Button
                    data-cursor="link"
                    className="rounded-full bg-[oklch(0.78_0.16_165)] text-black hover:bg-[oklch(0.78_0.16_165)/0.9]"
                    onClick={() => scrollToId("portfolio")}
                  >
                    View Portfolio
                  </Button>
                </Magnetic>

                <Magnetic>
                  <Button
                    data-cursor="link"
                    variant="outline"
                    className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10"
                    onClick={() => scrollToId("contact")}
                  >
                    Hire Me
                  </Button>
                </Magnetic>

                <span className="ml-2 text-sm text-white/60">
                  {person.location} • {person.remote}
                </span>
              </motion.div>

              <div className="mt-7 flex flex-wrap gap-2">
                {skills.core.map((s) => (
                  <Badge
                    key={s}
                    variant="secondary"
                    className="border-white/12 bg-white/6 text-white/80 hover:bg-white/10"
                  >
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <Section
          id="about"
          title="Know Me More"
          ghost="ABOUT"
          subtitle="A quick snapshot of who I am and how I work."
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl glass p-6">
              <h3 className="font-display text-xl">I build modern web apps that ship.</h3>
              <p className="mt-3 text-white/75 leading-relaxed">{person.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  data-cursor="link"
                  href={socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full px-4 py-2 text-sm border border-white/14 bg-white/5 hover:bg-white/10"
                >
                  WhatsApp
                </a>
                <a
                  data-cursor="link"
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full px-4 py-2 text-sm border border-white/14 bg-white/5 hover:bg-white/10"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl glass p-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-white/60">Name:</div>
                <div>{person.name}</div>
                <div className="text-white/60">Email:</div>
                <div className="break-all">{person.email}</div>
                <div className="text-white/60">From:</div>
                <div>{person.location}</div>
                <div className="text-white/60">Role:</div>
                <div>{person.role}</div>
              </div>
              <div className="mt-6">
                <a
                  data-cursor="link"
                  href={socials.email}
                  className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm bg-[oklch(0.78_0.16_165)] text-black hover:bg-[oklch(0.78_0.16_165)/0.9]"
                >
                  Download CV (Email me)
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* SERVICES */}
        <Section
          id="services"
          title="What I Do"
          ghost="SERVICES"
          subtitle="The kind of work you can hire me for."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[
              {
                t: "Frontend Engineering",
                d: "React UI systems, responsive layouts, animations, and component architecture.",
              },
              {
                t: "Backend APIs",
                d: "Node/Express APIs with JWT auth, validation, and clean REST design.",
              },
              {
                t: "Database & Scalability",
                d: "MongoDB modelling, query optimisation, indexing, and caching mindset.",
              },
              {
                t: "Deployment & CI/CD",
                d: "GitHub Actions pipelines, production deployments, and release discipline.",
              },
              {
                t: "Performance & UX",
                d: "Measure, optimize, and iterate—fast load, smooth interaction, clear UX.",
              },
              {
                t: "Full Stack Delivery",
                d: "End-to-end ownership—from UI to APIs to deployment.",
              },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl glass p-6">
                <div className="text-[12px] font-mono tracking-[0.22em] text-white/60">SERVICE</div>
                <h3 className="font-display mt-3 text-xl">{x.t}</h3>
                <p className="mt-3 text-white/70">{x.d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* RESUME */}
        <Section id="resume" title="Resume" ghost="SUMMARY" subtitle="Experience and what I delivered.">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-5">
              {experience.map((e) => (
                <div key={e.title} className="rounded-2xl glass p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <div className="font-display text-xl">{e.title}</div>
                      <div className="mt-1 text-sm text-white/70">
                        {e.company} • {e.location}
                      </div>
                    </div>
                    <div className="font-mono text-[12px] text-white/55">{e.period}</div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-white/75">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-white/40" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-2xl glass p-6">
              <div className="text-[12px] font-mono tracking-[0.22em] text-white/60">SKILLS</div>
              <div className="mt-4 space-y-4">
                {(
                  [
                    ["Frontend", skills.frontend],
                    ["Backend", skills.backend],
                    ["Databases", skills.databases],
                    ["Tools", skills.tools],
                  ] as const
                ).map(([label, list]) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="font-mono text-[11px] tracking-[0.22em] text-white/60">{label}</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {list.map((t) => (
                        <span
                          key={t}
                          className="rounded-full px-2.5 py-1 text-[11px] text-white/75 border border-white/10 bg-black/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* PORTFOLIO */}
        <Section
          id="portfolio"
          title="Portfolio"
          ghost="WORK"
          subtitle="Selected projects with live demos."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[...featured, ...rest].map((p) => (
              <a
                key={p.slug}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
                className="group rounded-2xl glass overflow-hidden hover:bg-white/10 transition"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-xl">{p.name}</div>
                      <div className="mt-1 text-sm text-white/70">{p.type}</div>
                    </div>
                    <span className="rounded-full px-3 py-1 text-[11px] font-mono border border-white/12 bg-white/5 text-white/75">
                      Live
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="rounded-full px-2.5 py-1 text-[11px] text-white/75 border border-white/10 bg-black/20"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-white/75">
                    {p.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex gap-3">
                        <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.16_165)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section
          id="contact"
          title="Get in Touch"
          ghost="CONTACT"
          subtitle="Tell me about your project or role."
          className="pb-20"
        >
          <div className="rounded-3xl glass p-7 md:p-10">
            <h3 className="font-display text-2xl">Let’s build something that feels premium.</h3>
            <p className="mt-3 max-w-2xl text-white/70">
              If you have a product idea, a client project, or a role that needs a strong MERN developer—message me.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                ["LinkedIn", socials.linkedin],
                ["WhatsApp", socials.whatsapp],
                ["Email", socials.email],
                ["Facebook", socials.facebook],
              ].map(([label, href]) => (
                <Magnetic key={label} strength={16}>
                  <a
                    data-cursor="link"
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="rounded-full px-5 py-2.5 text-sm border border-white/14 bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    {label}
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="mt-7 text-sm text-white/60">
              <span className="font-mono">{person.email}</span>
              <span className="mx-2">•</span>
              <span className="font-mono">{person.phone}</span>
            </div>
          </div>

          <footer className="mt-10 text-center text-xs text-white/45">
            © {new Date().getFullYear()} {person.name}. Built with React.
          </footer>
        </Section>
      </div>
    </div>
  );
}
