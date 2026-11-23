import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { home } from "../data/site-content.json";
import { FeaturedFilm } from "./FeaturedFilm";

const feature = home.hero.film;

function setup() {
  const view = render(<MemoryRouter initialEntries={["/?discipline=tools"]}><FeaturedFilm /></MemoryRouter>);
  const video = view.container.querySelector("video")!;
  const play = vi.spyOn(video, "play").mockResolvedValue();
  const activate = async () => {
    await act(async () => fireEvent.click(screen.getByRole("button", { name: feature.playLabel })));
  };
  return { video, play, activate };
}

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Featured film", () => {
  it("downloads on demand, transfers focus to native controls, and pauses for its study", async () => {
    const { video, play, activate } = setup();
    expect(video).not.toHaveAttribute("src");
    expect(video).not.toHaveAttribute("controls");
    await activate();
    expect(video).toHaveFocus();
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("src", feature.src);
    expect(play).toHaveBeenCalledOnce();
    vi.spyOn(video, "paused", "get").mockReturnValue(false);
    const pause = vi.spyOn(video, "pause").mockImplementation(() => {});
    const study = screen.getByRole("link", { name: feature.studyLabel });
    expect(study).toHaveAttribute("href", "/?discipline=tools&study=quiver");
    fireEvent.click(study);
    expect(pause).toHaveBeenCalledOnce();
  });

  it("offers a focused retry after playback or media failure", async () => {
    const { video, play, activate } = setup();
    play.mockRejectedValueOnce(new Error("decoding failed"));
    await activate();
    expect(screen.getByRole("status")).toHaveTextContent(feature.error);
    expect(screen.getByRole("button", { name: feature.playLabel })).toHaveFocus();
    await activate();
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.error(video);
    expect(screen.getByRole("button", { name: feature.playLabel })).toHaveFocus();
    await activate();
    expect(video).toHaveFocus();
  });
});
