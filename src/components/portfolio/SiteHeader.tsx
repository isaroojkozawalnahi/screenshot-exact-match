import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, profile } from "@/content/profile";
import { cn } from "@/lib/utils";

import { SectionLink } from "./SectionLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  // A menu click picks its section outright; scroll position decides the rest of the time.
  const lockedByClick = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  function select(id: string) {
    setActive(id);
    lockedByClick.current = true;
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      lockedByClick.current = false;
    }, 1200);
  }

  // Highlight the section currently in view: the last one whose top has passed the
  // upper third of the screen, or the final one once the page is scrolled to its end.
  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      if (lockedByClick.current) return;
      const line = window.innerHeight * 0.35;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      const page = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
        current = navItems[navItems.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(unlockTimer.current);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-hero-border bg-hero/85 text-hero-foreground backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-md focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-foreground"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <SectionLink
          section="home"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-md bg-primary font-display text-sm font-bold text-primary-foreground"
          >
            {profile.initials}
          </span>
          <span className="truncate font-display text-base font-semibold">{profile.name}</span>
        </SectionLink>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  onClick={() => select(item.id)}
                  inView={active === item.id}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors hover:text-hero-foreground",
                    active === item.id
                      ? "bg-hero-foreground/10 text-hero-foreground"
                      : "text-hero-muted",
                  )}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="grid size-10 shrink-0 place-items-center rounded-md border border-hero-border text-hero-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="border-t border-hero-border lg:hidden"
        >
          <ul className="mx-auto grid w-full max-w-6xl gap-1 px-5 py-3 sm:grid-cols-2 sm:px-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  onClick={() => {
                    setOpen(false);
                    select(item.id);
                  }}
                  inView={active === item.id}
                  className={cn(
                    "block rounded-md px-3 py-3 text-base",
                    active === item.id
                      ? "bg-hero-foreground/10 text-hero-foreground"
                      : "text-hero-muted",
                  )}
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
