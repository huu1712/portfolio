const items = [
  "shipping fast",
  "interface engineering",
  "performance budgets",
  "design systems",
  "typography",
  "edge rendering",
  "open source",
  "available 2026",
];

export default function Marquee() {
  return (
    <div
      aria-hidden
      className="border-y border-border bg-surface/40 py-6 overflow-hidden"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            className="flex shrink-0 items-center gap-12 px-8 font-display text-3xl font-bold tracking-tighter md:text-5xl"
          >
            {items.map((it, i) => (
              <li key={`${dup}-${i}`} className="flex items-center gap-12">
                <span
                  className={
                    i % 2 === 0 ? "text-foreground" : "text-foreground/30"
                  }
                >
                  {it}
                </span>
                <span className="inline-block h-2 w-2 rotate-45 bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
