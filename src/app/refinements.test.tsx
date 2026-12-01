import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Layout } from "./components/Layout";
import { Capabilities } from "./concept/Capabilities";
import { ContactFoot } from "./concept/ContactFoot";
import { Masthead } from "./concept/Masthead";
import { Experience } from "./concept/Experience";
import { WorkIndex } from "./concept/WorkIndex";
import { imageVariants } from "./lib/responsive-image";
import { home, study } from "./data/site-content.json";
import { portfolioProjects } from "./data/portfolio";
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
    render(<Experience />);
    expect(screen.getByText(home.experience.roles[0].years)).toHaveClass("meta-mono");
  });
});

describe("tablet layout", () => {
  it("keeps production figures with the jobs that earned them", () => {
    render(<Experience />);
    const roles = within(document.getElementById("career-roles")!).getAllByRole("listitem");
    expect(roles[0]).toHaveTextContent(/UNCX Network.*200\+ videos/);
    expect(roles[1]).toHaveTextContent(/Switch Studios.*30 HTML5 casino games, 20 of which went live/);
  });

  it("keeps the career span current and qualification details available", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(new Date(2031, 5, 15));
      render(<Experience />);
      expect(screen.getByText(/26 years in design and technology/)).toBeVisible();
      expect(screen.getByText(home.experience.qualifications[0].title)).toBeVisible();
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

  it("lays the title and summary over the reel, with routes to the work and contact", () => {
    renderRoutes("/", [{ path: "/", Component: Layout, children: [{ index: true, element: <Masthead /> }] }]);
    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Stephen Howe" })).toHaveAttribute("href", "/");
    expect(within(header).getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    expect(within(header).getByRole("link", { name: "CV" })).toHaveAttribute("href", "/cv");
    expect(within(header).getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
    const masthead = document.getElementById("top")!;
    const headline = within(masthead).getByRole("heading", { level: 1, name: "I turn complex briefs into creative work." });
    expect(headline).toBeVisible();
    expect(Array.from(headline.querySelectorAll(".text-accent"), phrase => phrase.textContent)).toEqual(["creative work."]);
    expect(headline.querySelector("em")).toBeNull();
    expect(within(masthead).getByText(home.hero.summary)).toBeVisible();
    expect(within(masthead).queryByRole("link", { name: home.work.heading })).toBeNull();
    expect(masthead.querySelector("video")).toHaveAttribute("aria-label", home.showreel.label);
    expect(masthead.querySelector("video")).toHaveAttribute("playsinline");
    expect(masthead.querySelector("picture source")).toHaveAttribute("srcset", expect.stringMatching(/^\/masthead\/reel-hero-phone\.jpg\?v=/));
    const reel = masthead.querySelector("video")!;
    const film = masthead.querySelector(".masthead-film")!;
    expect(film).toHaveAttribute("data-project", "Quiver");
    expect(reel).toHaveAttribute("data-visible", "false");
    fireEvent.playing(reel);
    for (const [time, credit] of [
      [3.84, "Art direction and AI filmmaking"],
      [5.48, "Editorial design for API news and data"],
      [13.12, "App flows and wired launchpad prototypes"],
      [22.84, "Launch films, lock announcements and Academy"],
      [29.88, "Modelling and animating the 3D library"],
      [36.80, "Art direction and editing for two music videos"],
      [43.36, "C4D + Mixamo character animation"],
      [46.76, "Art direction and AI filmmaking"],
    ] as const) {
      reel.currentTime = time;
      fireEvent.timeUpdate(reel);
      expect(within(masthead).getByText(credit)).toBeVisible();
      expect(film.getAttribute("data-project")).toBe(masthead.querySelector(".masthead-credit strong")?.textContent);
    }
    expect(reel).toHaveAttribute("data-visible", "true");
    fireEvent.ended(reel);
    expect(reel).toHaveAttribute("data-visible", "true");
    expect(within(masthead).getByRole("button", { name: home.showreel.play })).toBeVisible();
    // One opening, no second introduction under it.
    expect(document.querySelectorAll("main section")).toHaveLength(1);
    expect(within(masthead).getAllByRole("button")).toHaveLength(2);
  });

  it("holds the home frame before replay and lets the visitor stop the next loop", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private notify: (entries: { isIntersecting: boolean; intersectionRatio: number }[]) => void) {}
      observe() { this.notify([{ isIntersecting: true, intersectionRatio: 1 }]); }
      disconnect() {}
    });
    try {
      renderRoutes("/", [{ path: "/", Component: Masthead }]);
      const reel = screen.getByLabelText(home.showreel.label) as HTMLVideoElement;
      fireEvent.playing(reel);
      fireEvent.ended(reel);
      play.mockClear();
      act(() => vi.advanceTimersByTime(7999));
      expect(play).not.toHaveBeenCalled();
      act(() => vi.advanceTimersByTime(1));
      expect(play).toHaveBeenCalledOnce();
      fireEvent.playing(reel);
      fireEvent.ended(reel);
      fireEvent.click(screen.getByRole("button", { name: home.showreel.pause }));
      act(() => vi.advanceTimersByTime(10000));
      expect(play).toHaveBeenCalledOnce();
      reel.currentTime = 21;
      fireEvent.click(screen.getByRole("button", { name: home.showreel.rewind }));
      expect(play).toHaveBeenCalledTimes(2);
      expect(reel.currentTime).toBe(0);
    } finally {
      cleanup();
      vi.useRealTimers();
      play.mockRestore();
      pause.mockRestore();
    }
  });

  it("shows working materials and the related study for each practice", () => {
    renderRoutes("/", [{ path: "/", Component: Capabilities }]);
    expect(screen.getByText(home.capabilities.introduction)).toBeVisible();
    expect(screen.getAllByRole("img")).toHaveLength(6);
    home.capabilities.practices.forEach((practice) => {
      const project = portfolioProjects.find((item) => item.slug === practice.project)!;
      expect(screen.getByRole("heading", { name: practice.title })).toBeVisible();
      expect(screen.getByText(practice.body)).toBeVisible();
      expect(screen.getByRole("link", { name: project.title })).toHaveAttribute("href", `/?study=${project.slug}`);
      for (const sample of practice.samples) {
        const media = project.media?.find((item) => item.type === "image" && item.src === sample.src);
        if (!media) throw new Error(`Missing study image: ${sample.src}`);
        const image = screen.getByRole("img", { name: media.alt });
        expect(image).toHaveAttribute("width", String(imageVariants(media.src)!.w));
        expect(screen.getByText(sample.label)).toBeVisible();
      }
    });
  });

  it("opens a working material and returns focus to it on close", () => {
    renderRoutes("/", [{ path: "/", Component: Capabilities }]);
    const [first, second] = home.capabilities.practices[0]!.samples;
    const project = portfolioProjects.find((item) => item.slug === home.capabilities.practices[0]!.project);
    const alt = project?.media?.find((item) => item.src === second!.src)?.alt;
    expect(alt).toBeTruthy();
    const opener = screen.getByRole("button", { name: `View larger: ${alt}` });
    fireEvent.click(opener);
    const viewer = screen.getByRole("dialog", { name: `${home.capabilities.heading} gallery` });
    expect(within(viewer).getByRole("img")).toHaveAttribute("src", second!.src);
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(within(viewer).getByRole("img")).toHaveAttribute("src", first!.src);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(opener).toHaveFocus();
    expect(document.documentElement.style.overflow).not.toBe("hidden");
  });

  it("returns focus to the practice link after closing its study", async () => {
    renderRoutes("/", [{ path: "/", element: <><WorkIndex /><Capabilities /></> }]);
    const opener = screen.getByRole("link", { name: "Solana Diary" });
    fireEvent.click(opener);
    const panel = await screen.findByRole("dialog", { name: "Solana Diary" });
    fireEvent.click(within(panel).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(opener).toHaveFocus());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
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

  it("R3: sets career and education in one dated list, with the notes at the relaxed line-height", () => {
    render(<Experience />);
    const rows = document.querySelectorAll(".career-row");
    expect(rows).toHaveLength(3 + home.experience.qualifications.length);
    for (const row of rows) {
      expect(row).toHaveClass("entry-row");
      expect(row.parentElement).toHaveAttribute("data-home-entry");
      expect(row.querySelector("[data-home-entry], .entry-detail")).toBeNull();
    }
    for (const qualification of home.experience.qualifications) {
      expect(screen.getByText(qualification.institution)).toBeVisible();
      expect(screen.getByText(qualification.detail).className).toMatch(has("leading-relaxed"));
    }
  });

  it("R4: balances h1 and h2 and keeps the place name on one line", () => {
    expect(THEME).toMatch(/h1,\s*h2\s*\{\s*text-wrap:\s*balance;/);
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    expect(screen.getByText(home.hero.summary)).toBeVisible();
    expect(screen.queryByText(/open to roles and contracts/i)).toBeNull();
  });

  it("keeps the social links and portrait together and the masthead to video controls", async () => {
    renderRoutes("/", [{ path: "/", Component: Masthead }]);
    const masthead = document.getElementById("top")!;
    expect(await within(masthead).findByRole("group", { name: home.showreel.controls })).toBeVisible();
    expect(within(masthead).queryByRole("link")).toBeNull();
    expect(within(masthead).getAllByRole("button")).toHaveLength(2);
    expect(masthead.querySelector(".masthead-rail .masthead-credit")).toBeVisible();
    expect(masthead.querySelector("video[controls]")).toBeNull();
    render(<ContactFoot />);
    const contact = document.getElementById("contact")!;
    expect(within(contact).getByRole("img", { name: "Stephen Howe" })).toHaveAttribute("src", "/profile-photo.webp");
    const links = ["LinkedIn", "GitHub"].map(
      (name) => [...contact.querySelectorAll("a")].find((a) => a.textContent?.includes(name))!,
    );
    // Hidden until the profile is updated.
    expect(contact.textContent).not.toContain("Dribbble");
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
        project.media?.[0]?.type === "video" ? dialog.querySelector<HTMLElement>(".film")! : screen.getByTestId("study-banner").querySelector<HTMLElement>("[data-cover]")!;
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
    // A row of its own above the sheet, ending on the sheet's edges.
    for (const cls of ["mx-auto", "max-w-[828px]", "sm:px-6", "justify-between", "print:hidden"]) {
      expect(nav.className, cls).toMatch(has(cls));
    }
    for (const cls of ["max-w-[780px]", "sm:mx-auto", "print:border-0", "print:p-0"]) expect(main.className, cls).toMatch(has(cls));
    // Fixed or overlaid controls covered the CV's name and dates.
    for (const cls of ["fixed", "absolute", "sticky"]) expect(nav.className).not.toMatch(has(cls));
    expect(nav.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
