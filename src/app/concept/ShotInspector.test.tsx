import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { home } from "../data/site-content.json";
import { ShotInspector } from "./ShotInspector";

const shot = home.capabilities.examples.find((example) => example.project === "quiver")!.shot!;

function setup() {
  const view = render(<ShotInspector shot={shot} project="Quiver" />);
  const video = view.container.querySelector("video")!;
  const slider = screen.getByRole("slider", { name: shot.scrub });
  const button = screen.getByRole("button");
  let paused = true;
  const load = vi.spyOn(video, "load").mockImplementation(() => {});
  vi.spyOn(video, "paused", "get").mockImplementation(() => paused);
  const play = vi.spyOn(video, "play").mockImplementation(async () => {
    paused = false;
    fireEvent.play(video);
  });
  const pause = vi.spyOn(video, "pause").mockImplementation(() => {
    paused = true;
    fireEvent.pause(video);
  });
  const seek = (target: number) => fireEvent.change(slider, { target: { value: String(target) } });
  return { ...view, video, slider, button, play, pause, load, seek };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Quiver shot inspector", () => {
  it("presents the actual opening frame with no film source or autoplay before interaction", () => {
    const { video, button, slider, load } = setup();
    expect(video).toHaveAttribute("poster", shot.startFrame);
    expect(video).not.toHaveAttribute("src");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("preload", "none");
    expect(load).not.toHaveBeenCalled();
    expect(button).toHaveAccessibleName(shot.play);
    expect(slider).toHaveValue("0");
    expect(slider).toHaveAttribute("aria-valuetext", "Frame 1 of 48");
    expect(screen.getByRole("link", { name: shot.original })).toHaveAttribute("href", shot.src);
  });

  it("keeps the latest requested frame before metadata arrives and reaches both endpoints while paused", () => {
    const { video, slider, button, seek, play, load } = setup();
    seek(8);
    seek(47);
    expect(video).toHaveAttribute("src", shot.src);
    expect(load).toHaveBeenCalledTimes(1);
    expect(video.currentTime).toBe(0);
    vi.spyOn(video, "readyState", "get").mockReturnValue(1);
    fireEvent.loadedMetadata(video);
    expect(Math.floor(video.currentTime * shot.fps)).toBe(47);
    expect(slider).toHaveAttribute("aria-valuetext", "Frame 48 of 48");
    expect(button).toHaveAccessibleName(shot.replay);
    seek(0);
    expect(video.currentTime).toBe(0);
    expect(play).not.toHaveBeenCalled();
  });

  it("plays at the original speed, follows the playhead, pauses on scrub and replays from the beginning", async () => {
    const { video, slider, button, play, pause, seek } = setup();
    vi.spyOn(video, "readyState", "get").mockReturnValue(4);
    let tick: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => { tick = callback; return 1; });
    await act(async () => fireEvent.click(button));
    expect(button).toHaveAccessibleName(shot.pause);
    expect(video.playbackRate).toBe(1);
    video.currentTime = 0.5;
    act(() => tick?.(0));
    expect(slider).toHaveValue("12");
    seek(31);
    expect(pause).toHaveBeenCalledOnce();
    expect(Math.floor(video.currentTime * shot.fps)).toBe(31);
    expect(button).toHaveAccessibleName(shot.play);
    await act(async () => fireEvent.click(button));
    fireEvent.click(button);
    expect(pause).toHaveBeenCalledTimes(2);
    fireEvent.ended(video);
    expect(button).toHaveAccessibleName(shot.replay);
    expect(slider).toHaveValue("47");
    await act(async () => fireEvent.click(button));
    expect(video.currentTime).toBe(0);
    expect(slider).toHaveValue("0");
    expect(play).toHaveBeenCalledTimes(3);
  });

  it("ignores intentional playback interruptions and allows retry after a media error", async () => {
    const { button, video, play, load } = setup();
    play.mockRejectedValueOnce(new DOMException("Interrupted", "AbortError"));
    await act(async () => fireEvent.click(button));
    expect(screen.queryByRole("status")).toBeNull();
    play.mockRejectedValueOnce(new DOMException("Decode failed", "NotSupportedError"));
    await act(async () => fireEvent.click(button));
    expect(screen.getByRole("status")).toHaveTextContent(shot.error);
    Object.defineProperty(video, "error", { configurable: true, value: { code: 3 } });
    fireEvent.error(video);
    await act(async () => fireEvent.click(button));
    expect(load).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("pauses on scrolling away, hiding the page and unmounting, and detaches observers", async () => {
    let setVisible: ((visible: boolean) => void) | undefined;
    const disconnect = vi.fn();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        setVisible = (visible) => callback([{ isIntersecting: visible }]);
      }
      observe() {}
      disconnect = disconnect;
    });
    const { button, pause, unmount } = setup();
    await act(async () => fireEvent.click(button));
    act(() => setVisible?.(true));
    expect(pause).not.toHaveBeenCalled();
    act(() => setVisible?.(false));
    expect(pause).toHaveBeenCalledTimes(1);
    await act(async () => fireEvent.click(button));
    vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    expect(pause).toHaveBeenCalledTimes(2);
    await act(async () => fireEvent.click(button));
    unmount();
    expect(pause).toHaveBeenCalledTimes(3);
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
