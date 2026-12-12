import { ArrowRight, MapPin } from "lucide-react";

import { profile, technicalSkills } from "@/content/profile";

import { HeroDecor } from "./Decor";
import { Accent } from "./Section";
import { SectionLink } from "./SectionLink";

export function Hero() {
  const [firstName = profile.name, lastName = ""] = profile.name.split(" ");
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative overflow-hidden text-hero-foreground"
    >
      {/* Faint grid, a nod to packet captures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--hero-border)_1px,transparent_1px),linear-gradient(90deg,var(--hero-border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
      />
      <HeroDecor />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        <div className="min-w-0">
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-widest text-brand uppercase">
            <span>{profile.program}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.stage}</span>
          </p>
          <h1
            id="home-title"
            className="mt-5 text-5xl leading-[1.05] font-medium sm:text-7xl lg:text-8xl"
          >
            {firstName} <Accent>{lastName}</Accent>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-hero-muted">{profile.intro}</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-hero-muted">
            <MapPin className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {profile.institution}, {profile.city}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <SectionLink
              section="projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-brand hover:text-brand-foreground"
            >
              View my projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </SectionLink>
            <SectionLink
              section="contact"
              className="inline-flex items-center rounded-lg border border-hero-border px-5 py-3 text-sm font-semibold text-hero-foreground transition-colors duration-300 hover:border-brand hover:text-brand"
            >
              Get in touch
            </SectionLink>
          </div>
        </div>

        {/* Decorative terminal card; repeats facts shown elsewhere on the page */}
        <div
          aria-hidden="true"
          className="min-w-0 rounded-lg border border-border bg-card/80 shadow-card-hover backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 border-b border-hero-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-hero-foreground/25" />
            <span className="size-2.5 rounded-full bg-hero-foreground/25" />
            <span className="size-2.5 rounded-full bg-brand" />
            <span className="ml-3 font-mono text-xs text-hero-muted">arooj@portfolio</span>
          </div>
          <div className="space-y-4 p-5 font-mono text-sm leading-relaxed sm:p-6">
            <div>
              <p className="text-hero-muted">
                <span className="text-brand">$</span> whoami
              </p>
              <p>{profile.name.toLowerCase()}</p>
            </div>
            <div>
              <p className="text-hero-muted">
                <span className="text-brand">$</span> cat studying.txt
              </p>
              <p>
                {profile.program}, {profile.stage.toLowerCase()}
              </p>
            </div>
            <div>
              <p className="text-hero-muted">
                <span className="text-brand">$</span> ls learning/
              </p>
              <p className="break-words">
                {technicalSkills.map((skill) => skill.name.toLowerCase()).join("  ")}
              </p>
            </div>
            <p className="text-hero-muted">
              <span className="text-brand">$</span>{" "}
              <span className="inline-block h-4 w-2 translate-y-0.5 bg-brand" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
