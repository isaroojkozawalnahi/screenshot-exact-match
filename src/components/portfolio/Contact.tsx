import { ArrowUpRight, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

import { contact, profile } from "@/content/profile";

import { SectionDecor } from "./Decor";
import { Accent } from "./Section";
import { SectionLink } from "./SectionLink";

type ContactLink = {
  label: string;
  icon: LucideIcon;
  href: string;
  value: string;
  external: boolean;
  pending: boolean;
};

const links: ContactLink[] = [
  {
    label: "Email",
    icon: Mail,
    href: contact.email ? `mailto:${contact.email}` : "",
    value: contact.email ?? "Address coming soon",
    external: false,
    pending: contact.email === null,
  },
  {
    label: "GitHub",
    icon: Github,
    href: contact.github ?? "https://github.com",
    value: contact.github
      ? contact.github.replace(/^https?:\/\/(www\.)?/, "")
      : "Profile link coming soon",
    external: true,
    pending: contact.github === null,
  },
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: contact.linkedin ?? "https://www.linkedin.com",
    value: contact.linkedin
      ? contact.linkedin.replace(/^https?:\/\/(www\.)?/, "")
      : "Profile link coming soon",
    external: true,
    pending: contact.linkedin === null,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative border-t border-border/60 py-16 text-hero-foreground sm:py-24"
    >
      <SectionDecor variant="lily" />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="flex items-center gap-3 font-mono text-xs tracking-widest text-hero-muted uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-brand" />
          <span>06 / Contact</span>
        </p>
        <h2 id="contact-title" className="mt-4 text-4xl font-medium sm:text-5xl">
          Let's <Accent>connect</Accent>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-hero-muted sm:text-lg">
          Instructors, classmates and internship reviewers are welcome to reach out through any of
          these channels.
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {links.map((link) => {
            const body = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-brand group-hover:text-brand-foreground">
                  <link.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-semibold">{link.label}</span>
                  <span className="block truncate text-sm text-hero-muted">{link.value}</span>
                </span>
                {link.href ? (
                  <ArrowUpRight
                    className="size-5 shrink-0 text-hero-muted transition-colors group-hover:text-brand"
                    aria-hidden="true"
                  />
                ) : (
                  <span aria-hidden="true" />
                )}
              </>
            );
            const cardClass =
              "group grid h-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border border-border bg-card p-5 shadow-card transition-all duration-300";
            return (
              <li key={link.label}>
                {link.href ? (
                  <a
                    href={link.href}
                    className={`${cardClass} hover:border-primary hover:shadow-card-hover`}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={cardClass}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-hero-border bg-hero/60 text-hero-muted">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name} · {profile.program}, {profile.institution}
        </p>
        <SectionLink
          section="home"
          className="underline-offset-4 hover:text-hero-foreground hover:underline"
        >
          Back to top
        </SectionLink>
      </div>
    </footer>
  );
}
