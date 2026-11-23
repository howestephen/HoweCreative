import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Layout } from "./components/Layout";
import { Capabilities } from "./concept/Capabilities";
import { ContactFoot } from "./concept/ContactFoot";
import { Masthead, ProfileIntroduction } from "./concept/Masthead";
import { Experience } from "./concept/Experience";
import { WorkIndex } from "./concept/WorkIndex";
import { imageVariants } from "./lib/responsive-image";
import { home, study } from "./data/site-content.json";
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
    for (const file of sources(SRC)) {
      // The CV is a print document with its own type scale.
      if (file.endsWith("pages/CV.tsx")) continue;
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/tracking-\[/);
      expect(text, file).not.toMatch(/font-mono text-\[/);
    }
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    expect(screen.getByText("Creative Technologist")).toHaveClass("label-mono");
    render(<Experience />);
    expect(screen.getByText(home.experience.roles[0].years)).toHaveClass("meta-mono");
  });
});

describe("tablet layout", () => {
  it("keeps production figures with the jobs that earned them", () => {
    render(<Experience />);
    const roles = within(document.getElementById("career-roles")!).getAllByRole("listitem");
    expect(roles[0]).toHaveTextContent(/UNCX Network.*200\+ videos/);
    expect(roles[1]).toHaveTextContent(/Switch Studios.*30 HTML5 casino games shipped/);
  });

  it("keeps the career span current and qualification details available", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(new Date(2031, 5, 15));
      render(<Experience />);
      expect(screen.getByText(/26 years in design and technology/)).toBeVisible();
      const course = screen.getByText(home.experience.qualifications[0].title).closest("summary")!;
      fireEvent.click(course);
      expect(screen.getByText(home.experience.qualifications[0].detail)).toBeVisible();
    } finally {
      vi.useRealTimers();
    }
  });

  it("dates the ended UNCX role 2021 - 2026 on the CV", () => {
    renderRoutes("/cv", [{ path: "/cv", Component: CV }]);
    expect(screen.getByText(/November 2021 - November 2026 \| Remote/)).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Present/);
  });

  it("pairs the portrait introduction with the CV and keeps the masthead focused on work", () => {
    renderRoutes("/", [{ path: "/", Component: Layout, children: [{ index: true, element: <><Masthead /><ProfileIntroduction /></> }] }]);
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Stephen Howe" })).toHaveAttribute("href", "/");
    expect(within(header).getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    expect(within(header).queryByRole("link", { name: /CV/ })).toBeNull();
    const intro = screen.getByRole("region", { name: home.introduction.heading });
    expect(within(intro).getByRole("link", { name: "View CV" })).toHaveAttribute("href", "/cv");
    const masthead = document.getElementById("top")!;
    expect(masthead.compareDocumentPosition(intro) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(masthead).queryByText(home.introduction.body)).toBeNull();
    expect(within(masthead).getByRole("button", { name: /Redraw/ })).toBeVisible();
  });

  it("shows the process behind each practice using media from its named study", () => {
    render(<Capabilities />);
    for (const example of home.capabilities.examples) {
      const spread = screen.getByRole("article", { name: example.title });
      const project = portfolioProjects.find((item) => item.slug === example.project)!;
      expect(within(spread).getByText(example.approach)).toBeVisible();
      if (example.shot) {
        expect(within(spread).getByRole("slider", { name: example.shot.scrub })).toBeVisible();
        expect(within(spread).getByRole("link", { name: example.shot.original })).toHaveAttribute("href", example.shot.src);
        expect(project.media?.some((item) => item.src === example.shot.src && item.type === "video")).toBe(true);
        continue;
      }
      expect(within(spread).getByText(project.title)).toBeVisible();
      const samples = within(spread).getAllByRole("img");
      expect(samples).toHaveLength(2);
      example.frames.forEach((frame, index) => {
        const media = project.media?.find((item) => item.src === frame.src);
        expect(samples[index]).toHaveAccessibleName(media?.alt);
        expect(samples[index]).toHaveAttribute("src", frame.src);
        const dimensions = imageVariants(frame.src)!;
        expect(samples[index]).toHaveAttribute("width", String(dimensions.w));
        expect(samples[index]).toHaveAttribute("height", String(dimensions.h));
        expect(within(spread).getByText(frame.label)).toBeVisible();
      });
    }
  });

  it("opens the process evidence in place and returns focus to the chosen example", () => {
    render(<Capabilities />);
    const first = home.capabilities.examples.find((entry) => entry.project === "solana-diary")!;
    if (!first.frames) throw new Error("Missing process evidence");
    const opener = screen.getByRole("button", { name: `View larger: ${first.frames[1].label}` });
    fireEvent.click(opener);
    const viewer = screen.getByRole("dialog", { name: "Solana Diary gallery" });
    expect(within(viewer).getByRole("img")).toHaveAttribute("src", first.frames[1].src);
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(within(viewer).getByRole("img")).toHaveAttribute("src", first.frames[0].src);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
    expect(document.documentElement.style.overflow).not.toBe("hidden");
  });

  it("keeps the complete work collection available when a shared filter is unknown", () => {
    renderRoutes("/?discipline=unknown", [{ path: "/", Component: WorkIndex }]);
    expect(screen.getByRole("combobox")).toHaveValue("");
    expect(document.querySelectorAll("#work ol > li")).toHaveLength(selectedProjects.length);
  });
});

describe("refinements", () => {
  it("places the earlier work archive after the selected studies", () => {
    renderRoutes("/", [{ path: "/", Component: WorkIndex }]);
    const studies = screen.getByRole("list");
    const archive = screen.getByRole("link", { name: "Earlier work archive" });
    expect(studies.nextElementSibling).toBe(archive);
    expect(archive).toHaveAttribute("href", "/archive");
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
    expect(screen.getByText(/Open to roles/).textContent).toContain("Remote, UK");
  });

  it("keeps social links together in Contact and the masthead focused on work", () => {
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    expect(screen.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual(["#work", "/?study=quiver"]);
    render(<ContactFoot />);
    const contact = document.getElementById("contact")!;
    const links = ["LinkedIn", "GitHub", "Dribbble"].map(
      (name) => [...contact.querySelectorAll("a")].find((a) => a.textContent?.includes(name))!,
    );
    const parent = links[0]!.parentElement!;
    for (const link of links) expect(link.parentElement).toBe(parent);
    expect(parent.className).toMatch(has("flex-wrap"));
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
        project.media?.[0]?.type === "video" ? dialog.querySelector("video")! : screen.getByTestId("study-banner").querySelector<HTMLElement>("[data-cover]")!;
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
      if (project.tags.length) {
        const tags = within(dialog).getByRole("list", { name: study.toolsLabel });
        expect(chapters[2].parentElement?.nextElementSibling).toBe(tags);
        expect(within(tags).getAllByRole("listitem").map(item => item.textContent)).toEqual(project.tags);
        const gallery = within(dialog).queryByRole("region", { name: study.additionalImages });
        if (gallery) expect(tags.compareDocumentPosition(gallery) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      }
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
