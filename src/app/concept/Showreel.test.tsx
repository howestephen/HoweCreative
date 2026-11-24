import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { home } from "../data/site-content.json";
import { Showreel } from "./Showreel";

const reel = () => screen.getByLabelText(home.showreel.label);

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Showreel", () => {
  it("is a silent, looping, inline film with the phone cut offered first", () => {
    render(<Showreel />);
    const video = reel() as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("controls");
    const sources = [...video.querySelectorAll("source")];
    expect(sources.map((source) => source.getAttribute("src"))).toEqual(["/showreel-small.mp4", "/showreel.mp4"]);
    expect(sources[0]).toHaveAttribute("media", "(max-width: 640px)");
    // Each cut has its own poster and shape, switched at the same width.
    const css = readFileSync(join(process.cwd(), "src/styles/home.css"), "utf8");
    expect(css).toMatch(/\.reel \{[^}]*aspect-ratio: 12 \/ 5;[^}]*url\("\/showreel-poster\.jpg"\)/);
    expect(css).toMatch(/max-width: 40rem\) \{\s*\.reel \{ aspect-ratio: 4 \/ 3; background-image: url\("\/showreel-poster-small\.jpg"\); \}/);
  });

  it("ships every file it names, each within the 5 MB limit for public media", () => {
    for (const name of ["showreel.mp4", "showreel-small.mp4", "showreel-poster.jpg", "showreel-poster-small.jpg"]) {
      const path = join(process.cwd(), "public", name);
      expect(existsSync(path), name).toBe(true);
      expect(statSync(path).size, name).toBeLessThan(5 * 1024 * 1024);
    }
  });

  it("starts on arrival and lets the visitor pause and resume it", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
      fireEvent.play(this);
      return Promise.resolve();
    });
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLMediaElement) {
      fireEvent.pause(this);
    });
    render(<Showreel />);
    await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(1));
    fireEvent.click(await screen.findByRole("button", { name: home.showreel.pause }));
    expect(pause).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: home.showreel.play }));
    await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(2));
    expect(screen.getByRole("button", { name: home.showreel.pause })).toBeVisible();
  });

  it("rests out of view and does not restart a reel the visitor paused", async () => {
    let notify: (visible: boolean) => void = () => undefined;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        notify = (visible) => callback([{ isIntersecting: visible }]);
      }
      observe() {}
      disconnect() {}
    });
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
      fireEvent.play(this);
      return Promise.resolve();
    });
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLMediaElement) {
      fireEvent.pause(this);
    });
    render(<Showreel />);
    expect(play).not.toHaveBeenCalled();
    notify(true);
    await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(1));
    notify(false);
    expect(pause).toHaveBeenCalledTimes(1);
    notify(true);
    await vi.waitFor(() => expect(play).toHaveBeenCalledTimes(2));
    fireEvent.click(await screen.findByRole("button", { name: home.showreel.pause }));
    notify(false);
    notify(true);
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("stays on its poster with a Play control when playback is refused or motion is reduced", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("refused"));
    const { unmount } = render(<Showreel />);
    await vi.waitFor(() => expect(play).toHaveBeenCalled());
    expect(screen.getByRole("button", { name: home.showreel.play })).toBeVisible();
    unmount();
    play.mockClear();

    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("reduce"), media: query, onchange: null,
      addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    }));
    render(<Showreel />);
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: home.showreel.play })).toBeVisible();
  });
});
