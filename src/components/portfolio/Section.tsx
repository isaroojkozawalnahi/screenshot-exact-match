import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { SectionDecor } from "./Decor";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: string;
  /** Trailing word(s) of the heading, set in italic as the editorial highlight. */
  accent?: string;
  lead?: string;
  tinted?: boolean;
  children: ReactNode;
};

export function Section({ id, index, label, title, accent, lead, tinted, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative py-16 sm:py-24", tinted && "border-y border-border/60 bg-surface/30")}
    >
      <SectionDecor variant={Number(index) % 2 === 0 ? "lily" : "paws"} />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          <span>
            {index} / {label}
          </span>
        </p>
        <h2 id={`${id}-title`} className="mt-4 text-4xl font-medium text-foreground sm:text-5xl">
          {title}
          {accent ? <Accent> {accent}</Accent> : null}
        </h2>
        {lead ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {lead}
          </p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

// Italic serif highlight for key words in headings.
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-display font-medium text-brand italic">{children}</em>;
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
      {children}
    </li>
  );
}
