"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative isolate mt-24 overflow-hidden border-t border-border bg-surface/40 backdrop-blur-md"
    >
      <div className="pointer-events-none absolute inset-x-0 -bottom-10 select-none text-center">
        <Reveal>
          <span
            className="font-display block text-[clamp(5rem,22vw,22rem)] font-extrabold leading-none tracking-tighter text-foreground/[0.04]"
            aria-hidden
          >
            huutc.dev
          </span>
        </Reveal>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="mb-16 grid grid-cols-1 items-end gap-10 md:mb-24 md:grid-cols-[1fr_auto]">
            <div>
              <span className="eyebrow">04 / Get in touch</span>
              <h2 className="font-display mt-4 text-balance text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
                Let&apos;s build
                <br />
                something{" "}
                <span className="relative inline-block text-accent">
                  unreasonable.
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="absolute -bottom-2 left-0 h-1 w-full origin-left bg-accent"
                  />
                </span>
              </h2>
            </div>
            <a
              href="mailto:huu10a10vts@gmail.com"
              className="group inline-flex items-center gap-4 rounded-full border border-border-strong bg-background px-6 py-4 text-base font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={18} />
              <span className="hidden sm:inline">huu10a10vts@gmail.com</span>
              <span className="sm:hidden">Email me</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>

        <div className="flex flex-col-reverse items-start justify-between gap-8 border-t border-border pt-10 md:flex-row md:items-center">
          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            <span>© {year} Trần Chí Hữu — All rights reserved.</span>

          </div>

          <nav>
            <ul className="flex flex-wrap items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="inline-flex items-center rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#top"
                  className="ml-2 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  Back to top
                  <ArrowUpRight size={12} className="rotate-[-45deg]" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
