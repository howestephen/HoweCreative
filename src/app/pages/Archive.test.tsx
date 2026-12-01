import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { archive } from "../data/site-content.json";
import { imageVariants, variantUrl } from "../lib/responsive-image";
import { portfolioProjects } from "../data/portfolio";
import { WorkIndex } from "../concept/WorkIndex";
import { Archive, columnWaste, fillSpan, rowSizes } from "./Archive";

const earlierWork = archive.entries;

function renderAt(url: string) {
  const router = createMemoryRouter(
    [
      { path: "/", Component: WorkIndex },
      { path: "/archive", Component: Archive },
    ],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

describe("Archive", () => {
  it("goes straight into the earlier work, without repeating the home page's studies", () => {
    renderAt("/archive");
    expect(screen.getByRole("heading", { level: 1, name: "Earlier work" })).toBeInTheDocument();
    for (const entry of earlierWork) expect(screen.getByRole("heading", { name: entry.title })).toBeInTheDocument();
    for (const project of portfolioProjects)
      expect(screen.queryByRole("heading", { name: project.title })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /read the full case study/i })).not.toBeInTheDocument();
  });

  it("keeps the archive rule, date, title and indicator on one moving summary", () => {
    renderAt("/archive");
    const heading = screen.getByRole("heading", { name: earlierWork[0].title });
    const face = heading.closest("summary")!;
    expect(face).toHaveClass("entry-row", "border-t");
    expect(face).toContainElement(within(face).getByText(earlierWork[0].era));
    expect(face.querySelector(".archive-indicator")).toBeInTheDocument();
    expect(face.parentElement).toHaveAttribute("data-home-entry");
    expect(face.querySelector("[data-home-entry]")).toBeNull();
  });

  it("opens and closes every project at once", () => {
    renderAt("/archive");
    const rows = () => [...document.querySelectorAll("details")];
    fireEvent.click(screen.getByRole("button", { name: "Open all" }));
    expect(rows().every((d) => d.open)).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Close all" }));
    expect(rows().some((d) => d.open)).toBe(false);
  });

  it("restores single-row transitions after a bulk toggle", () => {
    renderAt("/archive");
    fireEvent.click(screen.getByRole("button", { name: "Open all" }));
    const row = screen.getByRole("heading", { name: "Kaleio" }).closest("details")!;
    expect(row.parentElement).toHaveAttribute("data-instant");
    fireEvent.click(row.querySelector("summary")!);
    expect(row.open).toBe(false);
    expect(row.parentElement).not.toHaveAttribute("data-instant");
  });

  it("scrolls each newly opened phone row to the top and respects reduced motion", () => {
    let phone = true;
    let reduced = false;
    const mediaQuery = window.matchMedia;
    vi.stubGlobal("matchMedia", (query: string) => ({ ...mediaQuery(query),
      matches: query === "(max-width: 639px)" ? phone : query === "(prefers-reduced-motion: reduce)" && reduced,
    }));
    const frames: FrameRequestCallback[] = [];
    const requestFrame = vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => frames.push(callback));
    try {
      renderAt("/archive");
      const first = screen.getByRole("heading", { name: "Kaleio" });
      const second = screen.getByRole("heading", { name: "Early films" });
      const firstScroll = vi.fn();
      const secondScroll = vi.fn();
      Object.assign(first.closest("details")!, { scrollIntoView: firstScroll });
      Object.assign(second.closest("details")!, { scrollIntoView: secondScroll });

      fireEvent.click(first);
      frames.shift()?.(0);
      expect(firstScroll).toHaveBeenCalledExactlyOnceWith({ behavior: "smooth", block: "start" });
      expect(secondScroll).not.toHaveBeenCalled();
      reduced = true;
      fireEvent.click(second);
      frames.shift()?.(0);
      expect(secondScroll).toHaveBeenCalledExactlyOnceWith({ behavior: "instant", block: "start" });

      fireEvent.click(second);
      fireEvent.click(screen.getByRole("button", { name: "Open all" }));
      fireEvent.click(screen.getByRole("button", { name: "Close all" }));
      phone = false;
      fireEvent.click(first);
      expect(frames).toHaveLength(0);
      expect(firstScroll).toHaveBeenCalledOnce();
      expect(secondScroll).toHaveBeenCalledOnce();
    } finally {
      requestFrame.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it("paces short and tall rows by their measured height in both directions", () => {
    vi.stubGlobal("CSS", { supports: () => true });
    const mediaQuery = window.matchMedia;
    vi.stubGlobal("matchMedia", (query: string) => ({ ...mediaQuery(query), matches: query === "(prefers-reduced-motion: no-preference)" }));
    try {
      renderAt("/archive");
      for (const [title, height] of [["Kaleio", 320], ["Early films", 720]] as const) {
        const row = screen.getByRole("heading", { name: title }).closest("details")!;
        const content = row.querySelector(".archive-panel > div")!;
        vi.spyOn(content, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 360, height));
        const summary = row.querySelector("summary")!;

        fireEvent.click(summary);
        expect(row.style.getPropertyValue("--archive-travel")).toBe(`${height}ms`);
        expect(row.open).toBe(true);
        fireEvent.click(summary);
        expect(row.style.getPropertyValue("--archive-travel")).toBe(`${height}ms`);
        expect(row.open).toBe(false);
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("pauses an archive film when its row closes", () => {
    renderAt("/archive");
    const row = screen.getByRole("heading", { name: "Kaleio" }).closest("details")!;
    const film = row.querySelector("video")!;
    vi.spyOn(film, "paused", "get").mockReturnValue(false);
    const pause = vi.spyOn(film, "pause").mockImplementation(() => {});
    row.open = true;
    fireEvent(row, new Event("toggle"));
    row.open = false;
    fireEvent(row, new Event("toggle"));
    expect(pause).toHaveBeenCalledOnce();
  });

  it("releases a closing panel so the browser can reveal it again", () => {
    vi.stubGlobal("CSS", { supports: () => true });
    const mediaQuery = window.matchMedia;
    vi.stubGlobal("matchMedia", (query: string) => ({ ...mediaQuery(query), matches: query === "(prefers-reduced-motion: no-preference)" }));
    try {
      renderAt("/archive");
      const row = screen.getByRole("heading", { name: "Kaleio" }).closest("details")!;
      const summary = row.querySelector("summary")!;
      const panel = row.querySelector<HTMLElement>(".archive-panel")!;
      fireEvent.click(summary);
      fireEvent.click(summary);
      expect(row).toHaveAttribute("data-closing");
      expect(panel.inert).toBe(true);

      const finished = new Event("animationend", { bubbles: true });
      Object.assign(finished, { animationName: "archive-collapse" });
      fireEvent(panel, finished);
      expect(row).not.toHaveAttribute("data-closing");
      expect(row).not.toHaveAttribute("data-paced");
      expect(panel.inert).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("puts beside the stills only the films they are tall enough for, the rest beneath", () => {
    renderAt("/archive");
    const row = screen.getByRole("heading", { name: "First UNCX rebrand" }).closest("details")!;
    const grid = within(row as HTMLElement).getByTestId("media-grid");
    const parts = [...grid.children];
    // A landscape still and a square one stand about three film rows high.
    expect(parts[0].querySelectorAll("video")).toHaveLength(6);
    expect(parts[parts.length - 1].querySelectorAll("video")).toHaveLength(8);
    expect(grid.querySelectorAll("video")).toHaveLength(14);
  });

  it("runs a lone film the full width of its column", () => {
    renderAt("/archive");
    const row = screen.getByRole("heading", { name: "Kaleio" }).closest("details")!;
    expect(row.querySelector(".film")!.className).toContain("lg:col-span-6");
  });

  it("uses one production credit for all three university films and keeps the documentary caption track", () => {
    renderAt("/archive");
    const row = screen.getByRole("heading", { name: "Early films" }).closest("details")!;
    fireEvent.click(row.querySelector("summary")!);
    expect(within(row).getByText("Stephen Howe worked across directing, audio and editing on all three university films.")).toBeVisible();
    expect([...row.querySelectorAll("video")].map((film) => film.getAttribute("aria-label"))).toEqual([
      "One Man's Work, Another Man's Play, university documentary",
      "Explosion Museum, university film",
      "New Portsmouth University Library, university film",
    ]);
    const documentary = row.querySelector('video[src$="/one-mans-work.mp4"]')!;
    expect(documentary).toHaveAttribute("preload", "none");
    expect(documentary.querySelector("track[kind='captions']")).toHaveAttribute("srclang", "en");
    expect(screen.queryByRole("heading", { name: "One Man's Work, Another Man's Play" })).not.toBeInTheDocument();
  });

  it("opens the clicked earlier-work image in the viewer", () => {
    renderAt("/archive");
    const entry = earlierWork.find((e) => e.media.some((m) => m.type === "image"))!;
    const image = entry.media.filter((m) => m.type === "image")[1] ?? entry.media.find((m) => m.type === "image")!;
    fireEvent.click(screen.getAllByRole("button", { name: `View larger: ${image.alt}` })[0]);
    const viewer = screen.getByRole("dialog", { name: `${entry.title} gallery` });
    expect(within(viewer).getByRole("img", { name: image.alt })).toBeInTheDocument();
  });

  it("returns focus to the thumbnail when the viewer closes", () => {
    renderAt("/archive");
    const entry = earlierWork.find((e) => e.media.some((m) => m.type === "image"))!;
    const image = entry.media.find((m) => m.type === "image")!;
    const thumb = screen.getAllByRole("button", { name: `View larger: ${image.alt}` })[0];
    thumb.focus();
    fireEvent.click(thumb);
    expect(document.documentElement.style.overflow).toBe("hidden");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(thumb);
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("is reached from the earlier work archive link after the selected studies", () => {
    const router = renderAt("/");
    fireEvent.click(screen.getByRole("link", { name: /earlier work archive/i }));
    expect(router.state.location.pathname).toBe("/archive");
  });

  it("has every earlier-work image and its retina sizes on disk", () => {
    for (const entry of earlierWork)
      for (const media of entry.media) {
        if (media.type !== "video") expect(existsSync(resolve("public", media.src.slice(1))), media.src).toBe(true);
        if (media.type !== "image") {
          if ("poster" in media && media.poster) expect(existsSync(resolve("public", media.poster.slice(1))), media.poster).toBe(true);
          if ("captions" in media && media.captions) expect(existsSync(resolve("public", media.captions.slice(1))), media.captions).toBe(true);
          continue;
        }
        for (const width of imageVariants(media.src)?.v ?? [])
          expect(existsSync(resolve("public", variantUrl(media.src, width).slice(1))), media.src).toBe(true);
        expect(imageVariants(media.src), media.src).toBeTruthy();
      }
  });

  it("keeps the scroll position when Back returns to the archive", async () => {
    const router = renderAt("/archive");
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    try {
      await act(async () => {
        await router.navigate("/?study=quiver");
      });
      await act(async () => {
        await router.navigate(-1);
      });
      expect(router.state.location.pathname).toBe("/archive");
      expect(scrollTo).not.toHaveBeenCalled();
    } finally {
      scrollTo.mockRestore();
    }
  });
});

describe("fill rules", () => {
  it("lets a short last row share the full width", () => {
    expect(fillSpan(0, 1)).toContain("lg:col-span-6");
    expect(fillSpan(1, 2)).toContain("lg:col-span-3");
    expect(fillSpan(0, 3)).toContain("lg:col-span-2");
    expect(fillSpan(3, 4)).toContain("lg:col-span-3");
    expect(fillSpan(6, 7)).toContain("lg:col-span-6");
    expect(fillSpan(5, 7)).toContain("lg:col-span-2");
    expect(fillSpan(4, 5)).toContain("sm:col-span-2");
  });

  it("measures the gap columns would leave", () => {
    expect(columnWaste([1, 1, 1], 3)).toBeCloseTo(0);
    expect(columnWaste([2, 1, 1], 2)).toBeCloseTo(0);
    // One tall piece beside two short ones leaves most of the row empty.
    expect(columnWaste([3, 0.5, 0.5], 3)).toBeGreaterThan(0.5);
  });

  it("splits pieces into even rows", () => {
    expect(rowSizes(6, 4)).toEqual([3, 3]);
    expect(rowSizes(29, 6)).toEqual([6, 6, 6, 6, 5]);
    expect(rowSizes(4, 4)).toEqual([4]);
  });
});
