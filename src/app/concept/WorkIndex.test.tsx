import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { portfolioProjects, selectedProjects } from "../data/portfolio";
import { MEDIA_ORIGIN } from "../lib/media-url";
import { WorkIndex } from "./WorkIndex";

function renderAt(url: string) {
  const router = createMemoryRouter([{ path: "/", Component: WorkIndex }], {
    initialEntries: [url],
  });
  render(<RouterProvider router={router} />);
  return router;
}

function cards() {
  return within(screen.getByRole("list")).getAllByRole("button");
}

describe("WorkIndex", () => {
  it("reveals each complete study card from its own stationary list item", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { name: "Selected work" })).toHaveAttribute("data-home-entry");
    for (const card of cards()) {
      expect(card.parentElement).toHaveAttribute("data-work-card");
      expect(card.parentElement).not.toHaveAttribute("data-home-entry");
      expect(card).toHaveClass("entry-card");
      expect(card).toContainElement(card.querySelector("img"));
      expect(card.querySelector("h3")).toBeInTheDocument();
      expect(card.querySelector("[data-work-card], [data-home-entry], .entry-media, .entry-detail")).toBeNull();
    }
  });

  it("shows the editorial sequence even on legacy discipline links", () => {
    renderAt("/?discipline=tools");
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(cards().map((card) => within(card).getByRole("heading").textContent))
      .toEqual(selectedProjects.map((project) => project.title));
  });

  it("shows every listed study as a card, with Quiver first", () => {
    renderAt("/");
    expect(cards()).toHaveLength(selectedProjects.length);
    expect(cards()[0]).toHaveTextContent("Quiver");
    expect(portfolioProjects.some((p) => p.slug === "ai-portfolio-system")).toBe(false);
    // A visitor can identify the work and disciplines before opening a study.
    expect(screen.queryByText("Read more")).not.toBeInTheDocument();
    expect(screen.queryByText("Watch the film")).not.toBeInTheDocument();
    for (const project of selectedProjects) {
      const card = screen.getByRole("button", { name: project.title });
      const image = card.querySelector(".cover-image");
      expect(image).toHaveAttribute("src", project.cardImage ?? project.image);
      if (project.cardImage) expect(card.querySelector(".cover-detail")).toBeNull();
      expect(project.media?.some((item) => item.src === project.image.split("?")[0])).toBe(true);
      expect(project.disciplines).toHaveLength(4);
      project.disciplines?.forEach((value) => expect(card).toHaveTextContent(value));
    }
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("emphasises the main production tools on Sapien and Solana Diary", () => {
    renderAt("/");
    const sapien = screen.getByRole("button", { name: "Sapien" });
    expect(sapien).toHaveTextContent("After Effects");
    expect(sapien).not.toHaveTextContent("Remotion");
    expect(screen.getByRole("button", { name: "Solana Diary" })).toHaveTextContent("Figma");
  });

  it("opens a study in a dialog and records it in the URL", async () => {
    const router = renderAt("/");
    fireEvent.click(cards()[0]);

    const dialog = screen.getByRole("dialog", { name: "Quiver" });
    expect(router.state.location.search).toBe("?study=quiver");
    // base-ui's Dialog locks the page behind the study and focuses Close.
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked"));
    expect(document.documentElement.style.overflowY).toBe("hidden");
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus());
  });

  it("features the Quiver advanced film with the phone at the top of its study", () => {
    renderAt("/?study=quiver");
    const dialog = screen.getByRole("dialog", { name: "Quiver" });
    const featured = dialog.querySelector(".film-lead video");
    // The edits with the phone are the primary films; the plain cuts are secondary.
    expect(featured).toHaveAttribute("src", `${MEDIA_ORIGIN}/case-studies/quiver/advanced-with-phone.mp4`);
    // Featured once, not repeated in the strip: the other three finals plus
    // two process clips (archer and impact; the mist test is not shown).
    expect(dialog.querySelectorAll('video[src$="/advanced-with-phone.mp4"]')).toHaveLength(1);
    expect(dialog.querySelectorAll("video")).toHaveLength(6);
    expect(dialog.querySelector('video[src$="/evidence-mist.mp4"]')).toBeNull();
  });

  it("does not feature a video for studies that lead with an image", () => {
    renderAt("/?study=solana-diary");
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector(".film-lead")).toBeNull();
  });

  it("closes on Escape, steps back in history and returns focus to the card", async () => {
    const router = renderAt("/");
    fireEvent.click(cards()[2]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    // A real key press starts at the focused element and bubbles up.
    await act(async () => {
      fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(router.state.location.search).toBe("");
    expect(router.state.historyAction).toBe("POP");
    await waitFor(() => expect(document.documentElement).not.toHaveAttribute("data-base-ui-scroll-locked"));
    expect(cards()[2]).toHaveFocus();
  });

  it("closes a shared link in place instead of leaving the page", async () => {
    const router = renderAt("/?study=quiver");
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Close" }));
    });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/");
    expect(router.state.location.search).toBe("");
    expect(router.state.historyAction).toBe("REPLACE");
  });

  it("reopens the study with Forward and moves focus back inside", async () => {
    const router = renderAt("/");
    const opener = cards()[0];
    fireEvent.click(opener);

    await act(async () => { await router.navigate(-1); });
    await waitFor(() => expect(opener).toHaveFocus());
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await act(async () => { await router.navigate(1); });
    const dialog = screen.getByRole("dialog", { name: "Quiver" });
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus());
  });

  it("opens every study on its header, above the text", () => {
    for (const project of portfolioProjects) {
      renderAt(`/?study=${project.slug}`);
      const dialog = screen.getByRole("dialog", { name: project.title });
      const text = within(dialog).getByText(project.fullDescription);
      const header = project.media?.[0]?.type === "video"
        ? dialog.querySelector("video")
        : [...dialog.querySelectorAll("img")].find((img) => img.getAttribute("src") === project.image);
      expect(header, project.slug).toBeTruthy();
      // DOCUMENT_POSITION_FOLLOWING: the text comes after the header.
      expect(header!.compareDocumentPosition(text) & 4, project.slug).toBeTruthy();
      cleanup();
    }
  });

  it("keeps logos in the gallery now the header shows the key image", () => {
    renderAt("/?study=solana-diary");
    expect(screen.getByRole("button", { name: "View larger: Solana Diary logo lockup" })).toBeInTheDocument();
  });

  it("opens the image that was clicked, not one offset by the study's videos", () => {
    renderAt("/?study=quiver");
    const thumbs = screen.getAllByRole("button", { name: /view larger/i });
    for (const thumb of thumbs) {
      const alt = thumb.getAttribute("aria-label")!.replace(/^View larger: /, "");
      fireEvent.click(thumb);
      const lightbox = screen.getByRole("dialog", { name: "Quiver gallery" });
      expect(within(lightbox).getByRole("img", { name: alt })).toBeInTheDocument();
      fireEvent.keyDown(window, { key: "Escape" });
    }
  });

  it("keeps the study open when Escape closes the image lightbox above it", async () => {
    renderAt("/?study=quiver");
    fireEvent.click(screen.getAllByRole("button", { name: /view larger/i })[0]);
    expect(screen.getByRole("dialog", { name: "Quiver gallery" })).toBeInTheDocument();

    const escape = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    fireEvent(document.activeElement!, escape);

    expect(escape.defaultPrevented).toBe(true);
    expect(screen.queryByRole("dialog", { name: "Quiver gallery" })).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Quiver" })).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked"));
  });

  it("zooms the lightbox image with a pinch instead of zooming the page", () => {
    renderAt("/?study=quiver");
    fireEvent.click(screen.getAllByRole("button", { name: /view larger/i })[0]);
    const lightbox = screen.getByRole("dialog", { name: "Quiver gallery" });
    // Page pinch-zoom over the full-screen image crashed iPhones; it is off here.
    expect(lightbox.style.touchAction).toBe("none");

    const image = lightbox.querySelector("img")!;
    const touch = (type: string, pointerId: number, clientX: number) => {
      const event = new Event(type, { bubbles: true });
      Object.assign(event, { pointerId, clientX, clientY: 300, pointerType: "touch" });
      fireEvent(image, event);
    };
    touch("pointerdown", 1, 100);
    touch("pointerdown", 2, 200);
    touch("pointermove", 2, 300); // fingers twice as far apart
    expect(image.style.transform).toContain("scale(2)");

    // Pinching back in never shrinks the image below its fitted size.
    touch("pointermove", 2, 110);
    expect(image.style.transform).toContain("scale(1)");
  });

  it("fills the viewport with the study and uses a solid scrim during the entrance", () => {
    renderAt("/?study=quiver");
    const study = screen.getByRole("dialog", { name: "Quiver" });
    const overlay = study.closest(".fixed");
    expect(study).toHaveClass("min-h-screen", "w-full");
    expect(study).not.toHaveClass("max-w-5xl");
    expect(document.querySelector("[class*='backdrop-blur']")).toBeNull();
    expect(overlay?.className).toContain("bg-neutral-900/70");
  });

  it("keeps Tab focus inside the lightbox while it covers the study", () => {
    renderAt("/?study=quiver");
    fireEvent.click(screen.getAllByRole("button", { name: /view larger/i })[0]);
    const lightbox = screen.getByRole("dialog", { name: "Quiver gallery" });
    // Park focus on a control of the study underneath, as native Tab could.
    // The study's own Close is the first; the lightbox's sits inside the study.
    within(screen.getByRole("dialog", { name: "Quiver" }))
      .getAllByRole("button", { name: "Close" })[0]
      .focus();

    fireEvent.keyDown(window, { key: "Tab" });
    expect(lightbox.contains(document.activeElement)).toBe(true);
  });

  it("gives each card a short accessible name with the teaser as its description", () => {
    renderAt("/");
    expect(cards()[0]).toHaveAccessibleName("Quiver");
    expect(cards()[0]).toHaveAccessibleDescription(/Four launch films.+Art direction.+AI filmmaking.+Motion design/);
  });

  it("shows every written section of every study, in order", () => {
    for (const project of portfolioProjects) {
      const { unmount } = render(
        <RouterProvider
          router={createMemoryRouter([{ path: "/", Component: WorkIndex }], {
            initialEntries: [`/?study=${project.slug}`],
          })}
        />,
      );
      const text = screen.getByRole("dialog").textContent ?? "";
      let from = 0;
      for (const section of project.overlaySections) {
        const at = text.indexOf(section.title, from);
        expect(at, `${project.slug}: ${section.title}`).toBeGreaterThanOrEqual(from);
        from = at + section.title.length;
      }
      unmount();
    }
  });

  it("renders a section written as '- ' lines as a list", () => {
    const project = portfolioProjects.find((p) => p.overlaySections.length > 0)!;
    const original = project.overlaySections;
    project.overlaySections = [{ id: "constraints", title: "Project limits", body: "- First limit\n- Second limit" }];
    try {
      renderAt(`/?study=${project.slug}`);
      const dialog = within(screen.getByRole("dialog"));
      expect(dialog.getByRole("region", { name: "Project limits" })).toBeInTheDocument();
      const items = dialog.getAllByRole("listitem");
      expect(items.map((item) => item.textContent)).toEqual(
        expect.arrayContaining(["First limit", "Second limit"]),
      );
    } finally {
      project.overlaySections = original;
    }
  });

  it("ignores an unknown study slug", () => {
    renderAt("/?study=not-a-study");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(cards()).toHaveLength(selectedProjects.length);
  });

  it("traps Tab focus inside the open study with base-ui's focus guards", async () => {
    renderAt("/?study=solana-diary");
    const dialog = screen.getByRole("dialog");
    // Focus guards sit either side of the popup: Tab past the last control or
    // Shift+Tab past the first lands on a guard, which sends focus back in.
    // jsdom cannot move focus on Tab, so the guards themselves are checked.
    const guards = [...document.querySelectorAll("[data-base-ui-focus-guard]")];
    expect(guards.length).toBeGreaterThanOrEqual(2);
    const before = guards.filter((g) => g.compareDocumentPosition(dialog) & Node.DOCUMENT_POSITION_FOLLOWING);
    const after = guards.filter((g) => g.compareDocumentPosition(dialog) & Node.DOCUMENT_POSITION_PRECEDING);
    expect(before.length).toBeGreaterThan(0);
    expect(after.length).toBeGreaterThan(0);
    await waitFor(() => expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus());
  });
});

describe("case study copy", () => {
  it("uses the same section structure for every study", () => {
    const format = [
      "Context and role",
      "Problem",
      "Constraints",
      "Key decisions",
      "Compromises",
      "Outcome",
      "What I learned",
    ];
    for (const project of portfolioProjects) {
      expect(project.overlaySections.map((s) => s.title), project.slug).toEqual(format);
    }
  });

  it("contains no em or en dashes", () => {
    const text = JSON.stringify(portfolioProjects);
    const dashes = [0x2013, 0x2014].map((code) => String.fromCharCode(code));
    for (const dash of dashes) expect(text).not.toContain(dash);
  });

  it("closes the gallery too when Back closes the study", async () => {
    const router = createMemoryRouter([{ path: "/", Component: WorkIndex }], {
      initialEntries: ["/", "/?study=quiver"],
      initialIndex: 1,
    });
    render(<RouterProvider router={router} />);
    const dialog = screen.getByRole("dialog", { name: "Quiver" });
    fireEvent.click(within(dialog).getAllByRole("button", { name: /^View larger/ })[0]);
    expect(screen.getByRole("dialog", { name: "Quiver gallery" })).toBeInTheDocument();

    await act(async () => {
      await router.navigate(-1);
    });
    expect(screen.queryByRole("dialog", { name: "Quiver gallery" })).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
