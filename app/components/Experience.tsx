"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Job = {
  company: string;
  role: string;
  range: string;
  location?: string;
  bullets: string[];
};

const jobs: Job[] = [
  {
    company: "Asian Hustle Network",
    role: "WordPress Developer",
    range: "09/2025 — Present",
    bullets: [
      "Develop and customize WordPress themes using Elementor and WPBakery; extend plugins to meet project requirements.",
      "Maintain and optimize websites for performance, security, and responsiveness.",
      "Collaborate with cross-functional teams to test, debug, and deliver high-quality websites on schedule.",
    ],
  },
  {
    company: "Freelance",
    role: "Frontend Developer · Angular",
    range: "01/2023 — 01/2026",
    location: "Korean Clients · Remote",
    bullets: [
      "Built scalable Angular + TypeScript apps with reusable component architecture, Reactive Forms, route guards, and role-based access.",
      "Shipped enterprise-grade ERP and order management systems with REST API integration and RxJS-driven real-time UI updates.",
      "Optimized performance via lazy loading, modular structure, and clean state handling; collaborated with Korean teams using GitHub, Trello, Agile workflows.",
    ],
  },
  {
    company: "Vietry",
    role: "Frontend Developer · WordPress",
    range: "12/2022 — 03/2025",
    bullets: [
      "Built and maintained multiple WordPress sites for Japanese business clients, focusing on mobile responsiveness and UX.",
      "Customized themes and integrated ACF, Elementor, Yoast SEO; implemented multilingual support.",
      "Converted Figma / PSD mockups into fully functional websites and produced banner assets for campaigns.",
    ],
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-7xl px-6 py-32 md:px-10 md:py-40"
    >
      <SectionHeading
        index="03 /"
        eyebrow="Trajectory"
        title="Where I've been."
      />

      <div ref={ref} className="relative grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:col-span-1 lg:block" aria-hidden>
          <div className="sticky top-32 ml-2 h-[60vh] w-px overflow-hidden bg-border">
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top bg-accent"
            />
          </div>
        </div>

        <ul className="lg:col-span-11 flex flex-col gap-4">
          {jobs.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
              <li className="group relative grid grid-cols-1 gap-6 rounded-2xl border border-border bg-surface/40 p-6 backdrop-blur-md transition-colors duration-500 hover:border-border-strong md:grid-cols-[16rem_1fr] md:gap-10 md:p-8">
                <span
                  aria-hidden
                  className="absolute -left-[34px] top-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border border-accent bg-background lg:block"
                >
                  <span className="absolute inset-1 rounded-full bg-accent" />
                </span>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-accent">
                    {job.range}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                    {job.company}
                  </h3>
                  <span className="text-sm text-muted">{job.location}</span>
                </div>

                <div className="flex flex-col gap-4">
                  <h4 className="text-lg font-semibold text-foreground md:text-xl">
                    {job.role}
                  </h4>
                  <ul className="flex flex-col gap-2.5 text-sm text-muted md:text-base">
                    {job.bullets.map((b, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.2 + j * 0.08,
                          duration: 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative pl-5"
                      >
                        <span
                          aria-hidden
                          className="absolute left-0 top-[0.55em] inline-block h-1.5 w-1.5 rounded-full bg-accent"
                        />
                        {b}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
