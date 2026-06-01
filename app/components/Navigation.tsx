"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "01", label: "About", href: "#about", target: "about" },
  { id: "02", label: "Work", href: "#work", target: "work" },
  { id: "03", label: "Experience", href: "#experience", target: "experience" },
  { id: "04", label: "Contact", href: "#contact", target: "contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(target);
      if (!el) return;
      const headerOffset = 72;
      const top =
        el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    }, 320);
  };

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.target))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (intersecting.length > 0) {
          setActive(intersecting[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0,
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-border bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-[0.7rem] font-bold text-black transition-transform group-hover:rotate-6">
            H
          </span>
          <span className="hidden sm:inline">huutc</span>
          <span className="animate-blink hidden font-mono text-accent sm:inline">
            _
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = active === l.target;
            return (
              <li key={l.id}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <span
                    className={`font-mono text-[0.65rem] transition-colors ${
                      isActive ? "text-accent" : "text-accent/70"
                    }`}
                  >
                    {l.id}
                  </span>
                  <span>{l.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      aria-hidden
                      className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-accent"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}

                  {!isActive && (
                    <span
                      aria-hidden
                      className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden md:inline-flex" />

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-medium transition-all hover:border-accent hover:text-accent md:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available
          </a>

          <ThemeToggle className="md:hidden" />

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <ul className="flex flex-col p-4">
              {links.map((l) => {
                const isActive = active === l.target;
                return (
                  <li key={l.id}>
                    <a
                      href={l.href}
                      onClick={(e) => handleMobileNav(e, l.target)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative flex items-center justify-between rounded-lg px-4 py-3 text-base transition-colors ${
                        isActive
                          ? "bg-surface text-foreground"
                          : "text-muted hover:bg-surface hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden
                          className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-accent"
                        />
                      )}
                      <span>{l.label}</span>
                      <span
                        className={`font-mono text-xs ${
                          isActive ? "text-accent" : "text-accent/70"
                        }`}
                      >
                        {l.id}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
