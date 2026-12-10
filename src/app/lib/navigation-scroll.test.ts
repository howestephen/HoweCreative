import { afterEach, describe, expect, it, vi } from "vitest";
import { navigationScrollBehavior, scrollToSection } from "./navigation-scroll";

afterEach(() => vi.unstubAllGlobals());

describe("navigationScrollBehavior", () => {
  it.each([[false, "smooth"], [true, "instant"]])("respects a reduced-motion preference of %s", (matches, behavior) => {
    const matchMedia = vi.fn(() => ({ matches }));
    vi.stubGlobal("matchMedia", matchMedia);
    expect(navigationScrollBehavior()).toBe(behavior);
    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
  });
});

it("focuses a section before scrolling it into view", () => {
  const section = document.createElement("section");
  section.scrollIntoView = vi.fn(() => expect(section).toHaveFocus());
  document.body.append(section);
  try {
    scrollToSection(section, "instant");
    expect(section).toHaveAttribute("tabindex", "-1");
    expect(section.style.outline).toContain("none");
    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
  } finally {
    section.remove();
  }
});
