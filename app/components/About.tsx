"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Layers,
  Type,
  Braces,
  Wind,
  Palette,
} from "lucide-react";
import {
  AngularIcon,
  BootstrapIcon,
  FigmaIcon,
  WordPressIcon,
} from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const skills = [
  { label: "Angular", Icon: AngularIcon, note: "Framework" },
  { label: "TypeScript", Icon: Type, note: "Lang" },
  { label: "JavaScript", Icon: Braces, note: "ES6+" },
  { label: "React", Icon: Atom, note: "UI Lib" },
  { label: "Next.js", Icon: Layers, note: "Framework" },
  { label: "WordPress", Icon: WordPressIcon, note: "CMS" },
  { label: "Tailwind", Icon: Wind, note: "CSS" },
  { label: "SCSS", Icon: Palette, note: "Styling" },
  { label: "Bootstrap", Icon: BootstrapIcon, note: "UI Kit" },
  { label: "Figma", Icon: FigmaIcon, note: "Design" },
];

const stats = [
  { value: "3+", label: "years building" },
  { value: "4", label: "companies served" },
  { value: "2", label: "languages spoken" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-7xl px-6 py-32 md:px-10 md:py-40"
    >
      <SectionHeading
        index="01 /"
        eyebrow="About"
        title="A Frontend Developer."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-[18rem_1fr] sm:gap-10">
              <Portrait />
              <div className="flex flex-col justify-center gap-5">
                <p className="text-balance text-lg leading-relaxed text-foreground md:text-xl">
                  I&apos;m a Frontend Developer specializing in{" "}
                  <span className="text-accent">Angular &amp; TypeScript</span>
                  . I build scalable, component-based SPAs — ERP systems,
                  e-commerce platforms, and order management tools — alongside
                  custom <span className="text-foreground">WordPress</span>{" "}
                  sites with deep ACF and SEO work.
                </p>
                <p className="text-balance text-base leading-relaxed text-muted">
                  I&apos;ve worked closely with Korean and Japanese teams,
                  shipping clean, maintainable code under Agile / Scrum.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid sm:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex items-baseline justify-between gap-4 bg-background p-5 sm:flex-col sm:items-start sm:justify-center sm:gap-2 sm:p-6"
                >
                  <span className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                    {s.value}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.15}>
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Stack &amp; Tools
              </h3>
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted">
                Top 10
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3">
            {skills.map((s, i) => (
              <SkillTile key={s.label} {...s} delay={i * 0.04} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type SkillIcon = React.ComponentType<{ size?: number; className?: string }>;

function SkillTile({
  label,
  note,
  Icon,
  delay,
}: {
  label: string;
  note: string;
  Icon: SkillIcon;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="group glass gradient-border flex items-center justify-between rounded-xl p-4"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-muted transition-colors group-hover:border-accent group-hover:text-accent">
          <Icon size={16} />
        </span>
        <div className="flex flex-col">
          <span className="text-sm font-medium leading-tight text-foreground">
            {label}
          </span>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
            {note}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function Portrait() {
  const services: { title: string; note: string }[] = [
    {
      title: "WordPress Websites",
      note: "Custom themes, Elementor, ACF & plugin development with SEO.",
    },
    {
      title: "Web Apps",
      note: "Angular & Next.js SPAs, ERPs, dashboards & e-commerce.",
    }
  ];

  return (
    <div className="relative w-full max-w-xs">
      <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface/40 backdrop-blur-md">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -left-16 h-48 w-48 rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(174,255,0,0.25), transparent 60%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative flex flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              ./services
            </span>
            <span className="text-accent">open · 2026</span>
          </div>

          <div className="flex flex-col gap-3 px-5 pt-6 pb-5">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-muted">
              {"// i can help with"}
            </span>
            <h3 className="font-display text-4xl font-bold leading-[0.9] tracking-tight">
              Build &amp;
              <br />
              <span className="text-accent">ship.</span>
            </h3>
            <span className="mt-1 h-px w-10 bg-accent" />
          </div>

          <ul className="flex flex-col divide-y divide-border border-t border-border">
            {services.map((s) => (
              <li
                key={s.title}
                className="group flex flex-col gap-1 px-5 py-3"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-foreground">
                  <span className="text-accent">→</span>
                  {s.title}
                </span>
                <span className="text-[0.78rem] leading-snug text-muted">
                  {s.note}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="mailto:huu10a10vts@gmail.com?subject=Project%20enquiry"
            className="group flex items-center justify-between border-t border-border px-5 py-3 text-sm font-medium text-muted transition-colors hover:bg-accent/[0.04] hover:text-accent"
          >
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em]">
              Start a project
            </span>
            <span className="text-accent transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      <div className="absolute -right-3 -top-3 flex items-center gap-2 rounded-md border border-border-strong bg-background px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted shadow-lg">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        services
      </div>
    </div>
  );
}
