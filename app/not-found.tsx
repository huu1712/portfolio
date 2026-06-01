"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, TerminalSquare } from "lucide-react";
import GradientBlobs from "./components/GradientBlobs";

export default function NotFound() {
  return (
    <main className="grain relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden px-6 py-24">
      <GradientBlobs />

      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.25em] text-muted backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Error 404 — route not found
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(5rem,22vw,15rem)] font-extrabold leading-[0.85] tracking-tighter"
        >
          4
          <span className="text-accent">0</span>4
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl text-balance text-base text-muted md:text-lg"
        >
          You&apos;ve found a page that doesn&apos;t exist. It probably never
          did. Or it was deprecated in a meeting you weren&apos;t invited to.
          Either way — try one of these:
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to safety
          </Link>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-3 rounded-full border border-border-strong bg-surface/60 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
          >
            <TerminalSquare size={16} />
            View projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface/50 text-left font-mono text-[0.75rem] backdrop-blur-md md:text-sm"
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-muted">~/huutc.dev</span>
          </div>
          <div className="space-y-1 px-4 py-3 text-muted">
            <p>
              <span className="text-accent">$</span> ls -la{" "}
              <span className="text-foreground">/this-page</span>
            </p>
            <p className="text-muted-2">ls: /this-page: No such file or directory</p>
            <p>
              <span className="text-accent">$</span> cd ..
              <span className="animate-blink ml-1 inline-block h-3 w-2 align-middle bg-accent" />
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
