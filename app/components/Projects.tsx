"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Project = {
  index: string;
  name: string;
  year: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  hue: string;
};

const projects: Project[] = [
  {
    index: "001",
    name: "MIT — Mijuit",
    year: "2023 — 2025",
    description:
      "Corporate website for Mijuit IT, a Korean enterprise software firm. Clean Angular-driven marketing layout with smooth routing and a responsive multi-device experience.",
    tags: ["Angular", "TypeScript", "Bootstrap"],
    demo: "https://mit.mijuit.co.kr/main_renewal",
    hue: "#aeff00",
  },
  {
    index: "002",
    name: "Mijuit Order System",
    year: "2023 — 2025",
    description:
      "Large-scale sales order & ERP platform used by Mijuit's distribution team. Reactive Forms, live inventory sync, multi-role access, Chart.js dashboards, and printable invoices.",
    tags: ["Angular", "TypeScript", "Bootstrap", "Chart.js"],
    demo: "https://sorder.mijuit.co.kr/loginERP",
    hue: "#f59e0b",
  },
  {
    index: "003",
    name: "Trân Châu Tươi Mood",
    year: "2024 — 2025",
    description:
      "Admin dashboard and storefront for a Vietnamese bubble-tea brand. Full CRUD product catalog, real-time stock, filtered order history with pagination.",
    tags: ["Angular", "TypeScript", "PrimeNG", "Bootstrap"],
    demo: "https://tranchaumood.com/",
    hue: "#ec4899",
  },
  {
    index: "004",
    name: "Chamwoodon",
    year: "2024 — 2025",
    description:
      "E-commerce site for a Korean wood-aged spirits brand. Reusable UI, Angular Router-driven flows, and a checkout that ships in three steps.",
    tags: ["Angular", "Bootstrap", "REST API"],
    demo: "https://chamwoodon.mijuit.co.kr/main",
    hue: "#22d3ee",
  },
  {
    index: "005",
    name: "Đặt sân thể thao",
    year: "2025",
    description:
      "Booking platform for a Vietnamese sports venue. Real-time slot availability, multi-role access, and admin dashboards built on Next.js + TypeScript.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    demo: "https://datsanthethao.vn/",
    hue: "#6366f1",
  },
  {
    index: "006",
    name: "HAN Royal Meat",
    year: "2025",
    description:
      "E-commerce site for a Korean premium meat brand. Reusable UI, Angular Router-driven flows, and a checkout that ships in three steps.",
    tags: ["Angular", "TypeScript", "Bootstrap"],
    demo: "https://hanroyalmeat.com/",
    hue: "#ef4444",
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="relative mx-auto w-full max-w-7xl px-6 py-32 md:px-10 md:py-40"
    >
      <SectionHeading
        index="02 /"
        eyebrow="Selected Work"
        title="Things worth shipping."
        description="A small set of recent projects — ERP platforms, e-commerce, and brand sites — built with Angular, TypeScript and a healthy obsession with detail."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.index} project={p} delay={i * 0.06} />
        ))}
      </div>

      <Reveal delay={0.2} className="mt-16">
        <a
          href="mailto:huu10a10vts@gmail.com"
          className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
        >
          <span className="font-mono uppercase tracking-[0.25em]">
            Ask for the full case studies
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-surface transition-transform duration-300 group-hover:translate-x-1 group-hover:border-accent">
            <ArrowUpRight size={14} />
          </span>
        </a>
      </Reveal>
    </section>
  );
}

function ProjectCard({
  project,
  delay,
}: {
  project: Project;
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 backdrop-blur-md transition-shadow duration-500 hover:shadow-accent-glow"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          style={{
            background: `
              radial-gradient(120% 80% at 20% 10%, ${project.hue}33 0%, transparent 55%),
              radial-gradient(80% 60% at 90% 100%, ${project.hue}22 0%, transparent 60%),
              repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 14px),
              #0a0a0a
            `,
          }}
        />
        <span
          className="absolute right-5 bottom-3 font-display text-7xl font-extrabold leading-none tracking-tighter text-foreground/8 md:text-8xl"
          aria-hidden
        >
          {project.index}
        </span>
        <span
          className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-background/70 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted backdrop-blur-md"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: project.hue }}
          />
          {project.year}
        </span>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(180deg, transparent 70%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            {project.name}
          </h3>
          <div className="flex shrink-0 items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} on GitHub`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-background transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon size={14} />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-background transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>

        <p className="line-clamp-2 max-w-prose text-balance text-sm text-muted md:text-base">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-border-strong bg-background/60 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          padding: 1,
          background: `conic-gradient(from var(--angle, 0deg), transparent 0%, ${project.hue} 25%, transparent 50%, ${project.hue} 75%, transparent 100%)`,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          animation: "spin-border 5s linear infinite",
        }}
      />
    </motion.article>
  );
}
