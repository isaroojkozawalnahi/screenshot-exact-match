import { cn } from "@/lib/utils";

// Purely decorative line art (lilies and cat paw prints). Every wrapper is
// aria-hidden and pointer-events-none and sits behind the content, in the obsidian `ornament` colour at 25-30% opacity.

type ArtProps = { className?: string };

const petal = "M100 132 C78 104 80 58 100 22 C120 58 122 104 100 132 Z M100 128 L100 44";

export function Lily({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-ornament", className)}
    >
      {[-78, -42, 0, 42, 78].map((angle) => (
        <path key={angle} d={petal} transform={`rotate(${angle} 100 132)`} />
      ))}
      {/* stamens */}
      {[-18, -6, 6, 18].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 132)`}>
          <path d="M100 130 L100 78" />
          <ellipse cx="100" cy="73" rx="2.4" ry="5.5" />
        </g>
      ))}
      {/* stem and leaves */}
      <path d="M100 132 C96 190 108 250 98 316" />
      <path d="M100 200 C70 196 48 214 38 244 C66 246 90 232 100 206" />
      <path d="M103 244 C130 236 152 250 164 278 C138 284 112 272 103 250" />
    </svg>
  );
}

export function Paw({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={cn("text-ornament", className)}>
      <path d="M20 19 C26 19 31 25 31 30 C31 34 27 35 24 34 C22 33 18 33 16 34 C13 35 9 34 9 30 C9 25 14 19 20 19 Z" />
      <ellipse cx="8.5" cy="17" rx="3.2" ry="4.4" transform="rotate(-24 8.5 17)" />
      <ellipse cx="15.5" cy="10" rx="3.3" ry="4.8" transform="rotate(-8 15.5 10)" />
      <ellipse cx="24.5" cy="10" rx="3.3" ry="4.8" transform="rotate(8 24.5 10)" />
      <ellipse cx="31.5" cy="17" rx="3.2" ry="4.4" transform="rotate(24 31.5 17)" />
    </svg>
  );
}

// A short trail of paw prints walking along an edge.
export function PawTrail({ className }: ArtProps) {
  return (
    <div className={cn("flex items-end gap-5", className)}>
      <Paw className="size-5 translate-y-2 rotate-[70deg]" />
      <Paw className="size-5 -translate-y-2 rotate-[100deg]" />
      <Paw className="size-5 translate-y-2 rotate-[75deg]" />
      <Paw className="size-5 -translate-y-2 rotate-[105deg]" />
    </div>
  );
}

const layer = "pointer-events-none absolute inset-0 overflow-hidden select-none";

export function HeroDecor() {
  return (
    <div aria-hidden="true" className={layer}>
      {/* upper corners */}
      <Lily className="absolute -top-12 -left-10 h-64 rotate-[150deg] opacity-25 sm:h-80" />
      <Lily className="absolute -top-10 -right-8 h-64 rotate-[205deg] opacity-30 sm:h-80" />
      {/* right edge */}
      <Lily className="absolute -right-12 -bottom-20 h-72 -rotate-[24deg] opacity-25 sm:h-[26rem]" />
      <PawTrail className="absolute top-6 left-1/3 hidden opacity-25 md:flex" />
      <PawTrail className="absolute right-24 bottom-6 opacity-30 sm:right-44" />
    </div>
  );
}

// Corner accent where one section hands over to the next; alternates between sections.
export function SectionDecor({ variant }: { variant: "lily" | "paws" }) {
  return (
    <div aria-hidden="true" className={layer}>
      {variant === "lily" ? (
        <Lily className="absolute -top-8 -right-6 h-56 rotate-[200deg] opacity-25 sm:h-72" />
      ) : (
        <PawTrail className="absolute top-8 right-6 opacity-30 sm:right-12" />
      )}
    </div>
  );
}
