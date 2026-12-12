import type { MouseEvent, ReactNode } from "react";

type SectionLinkProps = {
  section: string;
  className: string;
  onClick?: () => void;
  /** True while this link's section is the one in view. */
  inView?: boolean;
  children: ReactNode;
};

// In-page link to a section. It scrolls the section into view itself: letting the
// browser follow the #hash hands the scroll to the router, which interrupts it or
// restores a stale position when the same link is clicked twice.
export function SectionLink({ section, className, onClick, inView, children }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    const target = document.getElementById(section);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
  }

  return (
    <a
      href={`#${section}`}
      className={className}
      data-in-view={inView ? "true" : "false"}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
