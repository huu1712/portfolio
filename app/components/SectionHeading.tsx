import Reveal from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="mb-16 flex flex-col gap-6 md:mb-24">
      <Reveal>
        <div className="flex items-center gap-4 text-muted">
          <span className="font-mono text-xs tracking-[0.25em] text-accent">
            {index}
          </span>
          <span className="h-px w-12 bg-border-strong" />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-balance text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className="max-w-2xl text-balance text-base text-muted md:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
