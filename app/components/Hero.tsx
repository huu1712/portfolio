"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { LinkedinIcon } from "./BrandIcons";
import GradientBlobs from "./GradientBlobs";
import HeroCodeCard from "./HeroCodeCard";

const lineOne = ["huutc"];
const lineTwo = ["builds", "for", "the", "web."];

const wordVariants = {
  hidden: { y: "110%", opacity: 0 },
  show: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: {
      delay: 0.15 + i * 0.08,
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative isolate flex min-h-svh w-full flex-col justify-between overflow-hidden pt-32 pb-12"
    >
      <GradientBlobs />

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 text-xs md:px-10">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center gap-2 font-mono uppercase tracking-[0.25em] text-muted"
        >
          <MapPin size={12} className="text-accent" />
          <span>Hồ Chí Minh City · 10.74°N / 106.66°E</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="hidden font-mono uppercase tracking-[0.25em] text-muted sm:block"
        >
          v2026.06 — Portfolio
        </motion.div>
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="flex items-center gap-3 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] backdrop-blur-md">
              <Sparkles size={12} className="text-accent" />
              Open to frontend roles · 2026
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(2rem,5.2vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight">
            <SplitLine words={lineOne} startIndex={0} accentAt={0} />
            <span className="block text-muted/40">
              <SplitLine words={lineTwo} startIndex={lineOne.length} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="max-w-xl text-balance text-base text-muted md:text-lg"
          >
            Frontend Developer with 3+ years building scalable{" "}
            <span className="text-foreground">Angular &amp; TypeScript</span>{" "}
            SPAs — ERP systems, order tools, and editorial{" "}
            <span className="text-foreground">WordPress</span> sites for
            Korean and Japanese teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.02]"
            >
              View Work
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="/cv.pdf"
              download
              className="group inline-flex items-center gap-3 rounded-full border border-border-strong bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <Download
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              Download CV
            </a>
          </motion.div>
        </div>

        <div className="relative flex w-full justify-center lg:col-span-5 lg:justify-end">
          <HeroCodeCard />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="mx-auto mt-16 flex w-full max-w-7xl flex-col-reverse items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-10"
      >
        <ul className="flex items-center gap-2">
          {[
            {
              Icon: LinkedinIcon,
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/huutc/",
            },
            {
              Icon: Mail,
              label: "Email",
              href: "mailto:huu10a10vts@gmail.com",
            },
            {
              Icon: Phone,
              label: "Phone",
              href: "tel:+84376283388",
            },
          ].map(({ Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface/60 backdrop-blur-md transition-all hover:border-accent hover:text-accent"
              >
                <Icon
                  size={16}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#about"
          className="group flex items-center gap-3 self-end font-mono text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-accent"
        >
          <span>Scroll</span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-surface/60 backdrop-blur-md transition-transform duration-500 group-hover:translate-y-1">
            <ArrowDownRight size={14} />
          </span>
        </a>
      </motion.div>
    </section>
  );
}

function SplitLine({
  words,
  startIndex = 0,
  accentAt,
}: {
  words: string[];
  startIndex?: number;
  accentAt?: number;
}) {
  return (
    <span className="flex flex-wrap items-end gap-x-[0.28em] gap-y-[0.05em]">
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            custom={startIndex + i}
            variants={wordVariants}
            initial="hidden"
            animate="show"
            className={`inline-block ${
              accentAt === i ? "text-accent" : "text-foreground"
            }`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
