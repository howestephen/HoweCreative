import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Film } from "./Film";

const media = { type: "video" as const, src: "/case-studies/quiver/basic.mp4", poster: "/case-studies/quiver/basic.poster.jpg" };

describe("Film", () => {
  it("rests as a poster with one play button and no browser controls", () => {
    render(<Film media={media} label="Quiver basic film" posterWidth={480} />);
    const video = screen.getByLabelText("Quiver basic film");
    expect(video).not.toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "none");
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("starts the film and hands over to the browser controls when Play is pressed", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<Film media={media} label="Quiver basic film" posterWidth={480} />);
    fireEvent.click(screen.getByRole("button", { name: "Play Quiver basic film" }));
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Quiver basic film")).toHaveAttribute("controls");
    expect(screen.queryByRole("button")).toBeNull();
    play.mockRestore();
  });

  it("shows the controls when playback starts another way and keeps them if play is refused", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("refused"));
    const { unmount } = render(<Film media={media} label="Refused film" posterWidth={480} />);
    fireEvent.click(screen.getByRole("button", { name: "Play Refused film" }));
    await vi.waitFor(() => expect(play).toHaveBeenCalled());
    expect(screen.getByLabelText("Refused film")).toHaveAttribute("controls");
    unmount();
    play.mockRestore();

    render(<Film media={media} label="Autostarted film" posterWidth={480} />);
    fireEvent.play(screen.getByLabelText("Autostarted film"));
    expect(screen.getByLabelText("Autostarted film")).toHaveAttribute("controls");
  });

  it("adds a captions track only when the film has captions", () => {
    const { container, rerender } = render(<Film media={media} label="Film" posterWidth={480} captionLabel="English" />);
    expect(container.querySelector("track")).toBeNull();
    rerender(<Film media={{ ...media, captions: "/captions.vtt" }} label="Film" posterWidth={480} captionLabel="English" />);
    expect(container.querySelector("track")).toHaveAttribute("src", "/captions.vtt");
  });
});
