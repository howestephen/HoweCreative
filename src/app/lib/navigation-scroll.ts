export const navigationScrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

export const scrollToSection = (section: HTMLElement, behavior = navigationScrollBehavior()) => {
  if (section.tabIndex < 0) section.tabIndex = -1;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior, block: "start" });
};
