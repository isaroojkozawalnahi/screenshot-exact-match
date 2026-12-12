import {
  Award,
  Code2,
  Flag,
  GraduationCap,
  Languages,
  Network,
  Terminal,
  Users,
  type LucideIcon,
} from "lucide-react";

import { achievements, profile, projects, technicalSkills } from "@/content/profile";

import { Chip, Section } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" label="About" title="About me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              Interests
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <Chip key={interest}>{interest}</Chip>
              ))}
            </ul>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                <Users className="size-4" aria-hidden="true" /> Soft skills
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.softSkills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                <Languages className="size-4" aria-hidden="true" /> Languages
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.languages.map((language) => (
                  <Chip key={language}>{language}</Chip>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="02" label="Education" title="Education" tinted>
      <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <GraduationCap className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{profile.program}</h3>
          <p className="mt-1 text-base text-muted-foreground">
            {profile.institution}, {profile.city}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
            {profile.stage} · Currently enrolled
          </p>
        </div>
      </article>
    </Section>
  );
}

const skillIcons: Record<string, LucideIcon> = {
  Linux: Terminal,
  Python: Code2,
  "C++": Code2,
  Wireshark: Network,
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      label="Skills"
      title="Technical skills I'm currently learning"
      lead="I'm at the start of my studies, so these are skills in progress rather than finished expertise."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {technicalSkills.map((skill) => {
          const Icon = skillIcons[skill.name] ?? Code2;
          return (
            <li
              key={skill.name}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">{skill.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{skill.note}</p>
              <p className="mt-4 font-mono text-xs tracking-wider text-muted-foreground uppercase">
                Learning
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="04" label="Projects" title="Projects" tinted>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.title}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover sm:p-8">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-primary transition-colors group-hover:bg-brand"
              />
              <div className="flex items-center justify-between gap-4">
                <p className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  {project.context}
                </p>
                <p aria-hidden="true" className="font-mono text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="05"
      label="Achievements"
      title="Certifications & achievements"
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {achievements.map((item) => {
          const Icon = item.kind === "Certification" ? Award : Flag;
          return (
            <li
              key={item.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {item.kind}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
                <p className="mt-4 text-sm font-medium text-foreground">{item.meta}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
