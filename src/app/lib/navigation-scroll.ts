import type { MouseEvent } from "react";

export const navigationScrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

export const scrollToSection = (section: HTMLElement, behavior = navigationScrollBehavior()) => {
  if (section.tabIndex < 0) {
    section.tabIndex = -1;
    // Focus moves here for screen readers and Tab order. A section is not a
    // control, so it never draws the site's focus ring.
    section.style.outline = "none";
  }
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior, block: "start" });
};

export const jumpToSection = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
  const section = document.getElementById(target);
  if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  scrollToSection(section);
};
