"use client";

import { motion } from "framer-motion";

const t = {
  comment: "text-zinc-600",
  keyword: "text-fuchsia-300",
  type: "text-amber-300",
  prop: "text-sky-300",
  string: "text-accent",
  bool: "text-rose-300",
  punct: "text-zinc-500",
  plain: "text-zinc-300",
};

type Line = {
  num: number;
  content: React.ReactNode;
  active?: boolean;
};

const lines: Line[] = [
  {
    num: 1,
    content: <span className={t.comment}>{"// ~/huutc.ts"}</span>,
  },
  { num: 2, content: <>&nbsp;</> },
  {
    num: 3,
    content: (
      <>
        <span className={t.keyword}>const</span>
        <span className={t.plain}> me </span>
        <span className={t.punct}>= </span>
        <span className={t.punct}>{"{"}</span>
      </>
    ),
  },
  {
    num: 4,
    active: true,
    content: (
      <>
        <span className="pl-4">
          <span className={t.prop}>name</span>
          <span className={t.punct}>: </span>
          <span className={t.string}>{'"Trần Chí Hữu"'}</span>
          <span className={t.punct}>,</span>
        </span>
      </>
    ),
  },
  {
    num: 5,
    content: (
      <span className="pl-4">
        <span className={t.prop}>role</span>
        <span className={t.punct}>: </span>
        <span className={t.string}>{'"Frontend Developer"'}</span>
        <span className={t.punct}>,</span>
      </span>
    ),
  },
  {
    num: 6,
    content: (
      <span className="pl-4">
        <span className={t.prop}>based</span>
        <span className={t.punct}>: </span>
        <span className={t.string}>{'"TP.HCM, Việt Nam"'}</span>
        <span className={t.punct}>,</span>
      </span>
    ),
  },
  {
    num: 7,
    content: (
      <span className="pl-4">
        <span className={t.prop}>stack</span>
        <span className={t.punct}>: [</span>
      </span>
    ),
  },
  {
    num: 8,
    content: (
      <span className="pl-8">
        <span className={t.string}>{'"Angular"'}</span>
        <span className={t.punct}>, </span>
        <span className={t.string}>{'"TypeScript"'}</span>
        <span className={t.punct}>,</span>
      </span>
    ),
  },
  {
    num: 9,
    content: (
      <span className="pl-8">
        <span className={t.string}>{'"Next.js"'}</span>
        <span className={t.punct}>, </span>
        <span className={t.string}>{'"WordPress"'}</span>
        <span className={t.punct}>,</span>
      </span>
    ),
  },
  {
    num: 10,
    content: (
      <span className="pl-4">
        <span className={t.punct}>],</span>
      </span>
    ),
  },
  {
    num: 11,
    content: (
      <span className="pl-4">
        <span className={t.prop}>online</span>
        <span className={t.punct}>: </span>
        <span className={t.bool}>true</span>
        <span className={t.punct}>,</span>
      </span>
    ),
  },
  {
    num: 12,
    content: (
      <>
        <span className={t.punct}>{"}"}</span>
        <span className={t.plain}> </span>
        <span className={t.keyword}>as const</span>
        <span className={t.punct}>;</span>
      </>
    ),
  },
  { num: 13, content: <>&nbsp;</> },
  {
    num: 14,
    content: (
      <>
        <span className={t.plain}>me</span>
        <span className={t.punct}>.</span>
        <span className={t.keyword}>build</span>
        <span className={t.punct}>(</span>
        <span className={t.string}>{'"the web"'}</span>
        <span className={t.punct}>);</span>
      </>
    ),
  },
  {
    num: 15,
    content: (
      <span className={t.comment}>{"// → shipping since 2022"}</span>
    ),
  },
];

export default function HeroCodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -1.2 }}
      transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -4 }}
      className="group glass relative w-full max-w-md overflow-hidden rounded-2xl border border-border-strong shadow-accent-glow"
      style={{ transformPerspective: 1000 }}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface/80 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="ml-2 flex items-center gap-2 rounded-md border border-border bg-background/60 px-3 py-1 font-mono text-[0.7rem] text-muted">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="text-accent"
            aria-hidden
          >
            <path d="m18 16 4-4-4-4" />
            <path d="m6 8-4 4 4 4" />
            <path d="m14.5 4-5 16" />
          </svg>
          huutc.ts
        </div>
        <span className="ml-auto font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
          ⌘P
        </span>
      </div>

      <div className="relative font-mono text-[0.78rem] leading-[1.65] md:text-[0.82rem]">
        <pre className="m-0 flex flex-col p-0">
          {lines.map((line, i) => (
            <motion.div
              key={line.num}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 1 + i * 0.06,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative flex items-start ${
                line.active
                  ? "bg-accent/[0.06] before:absolute before:left-0 before:top-0 before:h-full before:w-[2px] before:bg-accent"
                  : ""
              }`}
            >
              <span
                aria-hidden
                className="w-10 shrink-0 select-none border-r border-border bg-background/40 px-3 py-0.5 text-right text-[0.65rem] text-muted-2"
              >
                {line.num}
              </span>
              <span className="flex-1 whitespace-pre py-0.5 pl-3 pr-4">
                {line.content}
                {i === lines.length - 1 && (
                  <span className="animate-blink ml-0.5 inline-block h-3 w-[2px] translate-y-0.5 bg-accent align-middle" />
                )}
              </span>
            </motion.div>
          ))}
        </pre>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-surface/80 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            online
          </span>
          <span>typescript</span>
        </div>
        <div className="flex items-center gap-3">
          <span>utf-8</span>
          <span className="text-accent">ln 4, col 16</span>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(174,255,0,0.08), transparent 70%)",
        }}
      />
    </motion.div>
  );
}
