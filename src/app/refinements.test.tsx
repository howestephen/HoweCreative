import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Layout } from "./components/Layout";
import { Capabilities } from "./concept/Capabilities";
import { ContactFoot } from "./concept/ContactFoot";
import { Masthead } from "./concept/Masthead";
import { Experience } from "./concept/Experience";
import { WorkIndex } from "./concept/WorkIndex";
import { imageVariants } from "./lib/responsive-image";
import { home } from "./data/site-content.json";
import { portfolioProjects, selectedProjects } from "./data/portfolio";
import { CV } from "./pages/CV";

// jsdom has no layout, so these assert the classes and rules that produce it.
// The measured widths are in handoffs/2026-10-13-a11y-and-layout-refinements.md.
const SRC = join(process.cwd(), "src");
const THEME = readFileSync(join(SRC, "styles/theme.css"), "utf8");
const has = (cls: string) => new RegExp(`(^|\\s)${cls.replace(/[[\]().+*/:%,-]/g, "\\$&")}(\\s|$)`);

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.(tsx?|css)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

function renderRoutes(url: string, routes: RouteObject[]) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
}

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("accessibility refinements", () => {
  it("A2: draws one 2px ink focus ring with a 2px offset for keyboard focus only", () => {
    const rule = THEME.match(/(^|\n)\s*:focus-visible\s*\{([^}]*)\}/);
    expect(rule, "a bare :focus-visible rule").not.toBeNull();
    expect(rule![2]).toMatch(/outline:\s*2px solid var\(--foreground\)/);
    expect(rule![2]).toMatch(/outline-offset:\s*2px/);
    expect(THEME).not.toMatch(/(^|\n)\s*:focus\s*\{/);
  });

  it("A3: never sets on-screen text below 11px", () => {
    for (const file of sources(SRC)) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/(?<!print:)text-\[(?:[0-9]|10)(?:\.\d+)?px\]/);
      expect(text, file).not.toMatch(/font-size:\s*(?:[0-9]|10)(?:\.\d+)?px/);
      expect(text, file).not.toMatch(/fontSize:\s*["']?(?:[0-9]|10)(?:\.\d+)?(?:px)?\b/);
    }
    // The CV's print output keeps its 10px labels.
    const cv = readFileSync(join(SRC, "app/pages/CV.tsx"), "utf8");
    expect(cv.match(/text-\[11px\] uppercase print:text-\[10px\]/g)).toHaveLength(3);
    expect(THEME).toMatch(/@utility label-mono \{[^}]*font-size:\s*11px/);
    expect(THEME).toMatch(/@utility meta-mono \{[^}]*font-size:\s*11px/);
  });
});

describe("label styles (R1)", () => {
  it("defines the label and meta styles once and uses no other mono tracking on the site", () => {
    expect(THEME.match(/@utility label-mono/g)).toHaveLength(1);
    expect(THEME.match(/@utility meta-mono/g)).toHaveLength(1);
    let uses = 0;
    for (const file of sources(SRC)) {
      // The CV is a print document with its own type scale.
      if (file.endsWith("pages/CV.tsx")) continue;
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/tracking-\[/);
      expect(text, file).not.toMatch(/font-mono text-\[/);
      uses += (text.match(/(^|[\s"'`])(label|meta)-mono(?=[\s"'`])/g) ?? []).length;
    }
    expect(uses).toBeGreaterThanOrEqual(30);
  });
});

describe("tablet layout", () => {
  it("L1: puts the hero stats in two columns in the lg band and four from xl", () => {
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    const dl = document.querySelector("#top dl")!;
    // xl:gap-x-4 leaves the widest value 6px of room in its 1280px cell.
    for (const cls of ["grid-cols-2", "sm:grid-cols-4", "lg:grid-cols-2", "xl:grid-cols-4", "xl:gap-x-4"]) {
      expect(dl.className).toMatch(has(cls));
    }
  });

  it("shows the UNCX stat as 5 yrs, fixed at the role's end date", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      for (const now of ["2026-11-02", "2031-06-15"]) {
        vi.setSystemTime(new Date(now));
        renderRoutes("/", [{ path: "/", Component: Masthead }]);
        const label = screen.getByText("lead designer, UNCX");
        expect(label.nextElementSibling!.textContent).toBe("5 yrs");
        cleanup();
      }
    } finally {
      vi.useRealTimers();
    }
  });

  it("dates the ended UNCX role 2021 - 2026 on the CV", () => {
    renderRoutes("/cv", [{ path: "/cv", Component: CV }]);
    expect(screen.getByText(/November 2021 - November 2026 \| Remote/)).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Present/);
  });

  it("L2: shows the header brand suffix only from lg", () => {
    renderRoutes("/", [{ path: "/", Component: Layout, children: [{ index: true, element: null }] }]);
    const suffix = screen.getByText(/- Creative Technologist/);
    expect(suffix.className).toMatch(has("hidden"));
    expect(suffix.className).toMatch(has("lg:inline"));
    expect(suffix.className).not.toMatch(/(^|\s)(sm|md):inline/);
  });

  it("shows the process behind each practice using media from its named study", () => {
    render(<Capabilities />);
    const panel = screen.getByRole("region", { name: "Quiver" });
    for (const example of home.capabilities.examples) {
      const option = screen.getByRole("radio", { name: example.label });
      fireEvent.click(option);
      expect(option).toBeChecked();
      const project = portfolioProjects.find((item) => item.slug === example.project)!;
      expect(panel).toHaveAccessibleName(project.title);
      expect(within(panel).getByText(example.caption)).toBeVisible();
      const figures = [...panel.querySelectorAll("figure")];
      expect(figures).toHaveLength(3);
      example.frames.forEach((frame, index) => {
        const media = project.media?.find((item) => item.src === frame.src);
        expect(media).toBeDefined();
        const element = figures[index].querySelector(media?.type === "video" ? "video" : "img");
        expect(element).toHaveAttribute("src", frame.src);
        const dimensions = imageVariants(media!.poster ?? media!.src)!;
        expect(element).toHaveAttribute("width", String(dimensions.w));
        expect(element).toHaveAttribute("height", String(dimensions.h));
        expect(figures[index]).toHaveTextContent(frame.label);
      });
      expect(panel.querySelector("video") !== null).toBe(example.project === "quiver");
    }
  });

  it("L4: spans only an odd last card across both tablet columns", () => {
    renderRoutes("/", [{ path: "/", Component: WorkIndex }]);
    const cards = [...document.querySelectorAll("#work ol > li")];
    expect(cards).toHaveLength(selectedProjects.length);
    const last = cards[cards.length - 1]!;
    const spanning = cards.filter((li) => has("lg:col-span-1").test(li.className));
    const oddTail = selectedProjects.length % 2 === 1;
    expect(spanning).toEqual(oddTail ? [last] : []);
    if (oddTail) {
      expect(last.className).toMatch(has("sm:col-span-2"));
      const button = last.querySelector("button")!;
      // Side by side in the tablet band, back to a stacked card on desktop.
      for (const cls of ["flex", "flex-col", "sm:grid", "sm:grid-cols-5", "lg:flex"]) {
        expect(button.className, cls).toMatch(has(cls));
      }
      const [image, text] = [...button.children];
      expect(image!.className).toMatch(has("sm:col-span-3"));
      expect(text!.className).toMatch(has("sm:col-span-2"));
    }
    for (const li of cards.slice(0, -1)) {
      expect(li.querySelector("button")!.className).not.toMatch(/(^|\s)sm:grid/);
    }
  });
});

describe("refinements", () => {
  it("keeps the detailed capabilities and tools available on demand", () => {
    render(<Capabilities />);
    const detail = screen.getByText(home.capabilities.detailsLabel).closest("details")!;
    expect(detail.open).toBe(false);
    fireEvent.click(detail.querySelector("summary")!);
    expect(detail.open).toBe(true);
    for (const practice of home.capabilities.practices) {
      expect(within(detail).getByText(practice.tools)).toBeVisible();
    }
  });

  it("puts archive navigation beside the heading and ends the section with the studies", () => {
    renderRoutes("/", [{ path: "/", Component: WorkIndex }]);
    const header = screen.getByRole("heading", { name: "Selected work" }).parentElement!;
    expect(within(header).getByRole("link", { name: "Full archive" })).toHaveAttribute("href", "/archive");
    const studies = screen.getByRole("list");
    expect(header.nextElementSibling).toBe(studies);
    expect(studies.nextElementSibling).toBeNull();
  });

  it("R3: sets the education institution lines at the relaxed body line-height", () => {
    render(<Experience />);
    for (const name of [/University of Portsmouth/, /Tech Educators/]) {
      expect(screen.getByText(name).className).toMatch(has("leading-relaxed"));
    }
  });

  it("R4: balances h1 and h2 and keeps the place name on one line", () => {
    expect(THEME).toMatch(/h1,\s*h2\s*\{\s*text-wrap:\s*balance;/);
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    expect(screen.getByText(/Open to roles/).textContent).toContain("remote, UK");
  });

  it("R5: starts the phone link row at the column edge and keeps the contact links on one row", () => {
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    const row = screen.getByRole("link", { name: /LinkedIn/ }).parentElement!;
    expect(row.className).not.toMatch(/(^|\s)pl-/);
    render(<ContactFoot />);
    const contact = document.getElementById("contact")!;
    const links = ["LinkedIn", "GitHub", "Dribbble"].map(
      (name) => [...contact.querySelectorAll("a")].find((a) => a.textContent?.includes(name))!,
    );
    const parent = links[0]!.parentElement!;
    for (const link of links) expect(link.parentElement).toBe(parent);
    expect(parent.className).not.toMatch(has("flex-wrap"));
    // 24px gaps overflow a 320px phone; 16px fits.
    expect(parent.className).toMatch(has("gap-x-4"));
    expect(parent.className).toMatch(has("sm:gap-x-6"));
    expect(parent.querySelector('a[href="/cv"]')).toBeNull();
  });

  it("R7: gives every study the same full-width 16:9 header, captioned by its facts, above the text", () => {
    for (const project of portfolioProjects) {
      renderRoutes(`/?study=${project.slug}`, [{ path: "/", Component: WorkIndex }]);
      const dialog = screen.getByRole("dialog", { name: project.title });
      const header =
        project.media?.[0]?.type === "video" ? dialog.querySelector("video")! : screen.getByTestId("study-banner");
      expect(header.className, project.slug).toMatch(has("aspect-video"));
      expect(header.className, project.slug).toMatch(has("w-full"));
      const facts = within(dialog).getByTestId("study-facts");
      for (const value of [project.role, project.client, project.year, project.status]) {
        expect(within(facts).getAllByText(value).length, `${project.slug}: ${value}`).toBeGreaterThan(0);
      }
      // Header, then facts, then the written text, then the media rows.
      const text = within(dialog).getByText(project.fullDescription);
      expect(header.compareDocumentPosition(facts) & 4, project.slug).toBeTruthy();
      expect(facts.compareDocumentPosition(text) & 4, project.slug).toBeTruthy();
      cleanup();
    }
  });

  it("R7b: tells every study in three chapters, the result inverted", () => {
    for (const project of portfolioProjects) {
      renderRoutes(`/?study=${project.slug}`, [{ path: "/", Component: WorkIndex }]);
      const dialog = screen.getByRole("dialog", { name: project.title });
      const chapters = within(dialog).getAllByRole("article");
      expect(chapters.map((c) => c.getAttribute("aria-label")), project.slug).toEqual([
        "The brief",
        "The approach",
        "The result",
      ]);
      expect(chapters[2].className, project.slug).toMatch(has("bg-foreground"));
      // Each section sits in its chapter.
      expect(within(chapters[0]).getByRole("region", { name: "Problem" })).toBeInTheDocument();
      expect(within(chapters[1]).getByRole("region", { name: "Key decisions" })).toBeInTheDocument();
      expect(within(chapters[2]).getByRole("region", { name: "Outcome" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("R8: sets the CV actions on the CV column, scrolling with it, and keeps them out of print", () => {
    renderRoutes("/cv", [{ path: "/cv", Component: CV }]);
    const nav = screen.getByRole("navigation", { name: "CV actions" });
    const main = document.querySelector(".cv-page main")!;
    // Same width and padding as the column, so the buttons end on its edge.
    for (const cls of ["absolute", "inset-x-0", "mx-auto", "max-w-[780px]", "px-6", "justify-end", "print:hidden"]) {
      expect(nav.className, cls).toMatch(has(cls));
    }
    for (const cls of ["max-w-[780px]", "px-6", "mx-auto"]) expect(main.className, cls).toMatch(has(cls));
    // Fixed controls covered the CV's right-aligned dates when scrolled.
    expect(nav.className).not.toMatch(has("fixed"));
    expect(nav.parentElement!.className).toMatch(has("relative"));
  });
});
