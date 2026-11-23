import type { MouseEvent } from "react";

export const navigationScrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

export const scrollToSection = (section: HTMLElement, behavior = navigationScrollBehavior()) => {
  if (section.tabIndex < 0) section.tabIndex = -1;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior, block: "start" });
};

export const jumpToSection = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
  const section = document.getElementById(target);
  if (!section || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  scrollToSection(section);
};
