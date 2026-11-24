import { createElement } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cardState, readingProgress, useReadingMotion } from "./scroll-reveal";

afterEach(() => vi.restoreAllMocks());

function CardFixture() {
  const ref = useReadingMotion();
  return createElement("div", { ref },
    createElement("div", { "data-work-card": true, "data-testid": "anchor" },
      createElement("button", null, "Open project")),
  );
}

describe("reading motion", () => {
  it.each([640, 844, 1080])("plays visibly in both directions in a %ipx scrollport", (height) => {
    const sweep = [.95, .78, .59, .40, .2, .40, .59, .78];
    const expected = [0, 0, .5, 1, 1, 1, .5, 0];
    sweep.forEach((position, index) => {
      expect(readingProgress(position * height, height)).toBeCloseTo(expected[index] ?? -1);
    });
    expect(readingProgress(0, 0)).toBe(1);
  });
});

describe("timed card entrances", () => {
  it("crosses the reading line once and waits for the return threshold to rearm", () => {
    expect(cardState(undefined, 910, 1000)).toBe("waiting");
    expect(cardState("waiting", 750, 1000)).toBe("waiting");
    expect(cardState("waiting", 720, 1000)).toBe("shown");
    expect(cardState("shown", 800, 1000)).toBe("shown");
    expect(cardState("shown", 860, 1000)).toBe("waiting");
    expect(cardState("waiting", -10, 1000)).toBe("shown");
    expect(cardState(undefined, 100, 0)).toBe("shown");
  });

  it("measures the anchor and keeps a keyboard-focused card settled after focus leaves", async () => {
    let position = window.innerHeight;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      return DOMRect.fromRect({ y: this.hasAttribute("data-work-card") ? position : 0 });
    });
    render(createElement(CardFixture));
    const anchor = screen.getByTestId("anchor");
    expect(anchor).toHaveAttribute("data-card-state", "waiting");

    position = window.innerHeight * .7;
    fireEvent.scroll(window);
    await waitFor(() => expect(anchor).toHaveAttribute("data-card-state", "shown"));

    const button = screen.getByRole("button");
    act(() => { button.focus(); });
    expect(anchor).toHaveAttribute("data-card-state", "pinned");
    act(() => { button.blur(); });
    position = window.innerHeight;
    fireEvent.scroll(window);
    await act(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
    expect(anchor).toHaveAttribute("data-card-state", "pinned");
  });

  it("uses the visible CSS default whenever reduced motion is active", () => {
    let reduced = true;
    const changes = new EventTarget();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    vi.spyOn(window, "matchMedia").mockReturnValue({
      ...preference,
      get matches() { return reduced; },
      addEventListener: changes.addEventListener.bind(changes),
      removeEventListener: changes.removeEventListener.bind(changes),
    });
    render(createElement(CardFixture));
    const anchor = screen.getByTestId("anchor");
    expect(anchor).not.toHaveAttribute("data-card-state");
    reduced = false;
    changes.dispatchEvent(new Event("change"));
    expect(anchor).toHaveAttribute("data-card-state", "shown");
    reduced = true;
    changes.dispatchEvent(new Event("change"));
    expect(anchor).not.toHaveAttribute("data-card-state");
  });
});
