import { useLayoutEffect, useRef } from "react";

/** The first visible part of an item stays quiet at the foot of the screen.
 * Its entrance plays through the reading area and unwinds on the way back. */
export function readingProgress(top: number, height: number): number {
  if (height <= 0) return 1;
  return Math.max(0, Math.min(1, (height * 0.78 - top) / (height * 0.38)));
}

type CardState = "waiting" | "shown" | "pinned";

/** Leave a gap between the enter and return thresholds so small scroll
 * corrections cannot restart a card while its entrance is settling. */
export function cardState(previous: string | undefined, top: number, height: number): CardState {
  if (previous === "pinned") return "pinned";
  if (height <= 0 || top <= height * .72) return "shown";
  if (previous === "shown" && top < height * .86) return "shown";
  return "waiting";
}

/** Both routes measure stationary layout boxes. Only children move, so a
 * transform never feeds its own offset back into the next scroll sample. */
export function useReadingMotion() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const viewport = root.closest<HTMLElement>(".study-viewport");
    const scroller = viewport ?? window;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entries: HTMLElement[] = [];
    let cards: HTMLElement[] = [];
    let pending = 0;

    const measure = () => {
      pending = 0;
      if (preference.matches) return;
      const origin = viewport?.getBoundingClientRect().top ?? 0;
      const height = viewport?.clientHeight ?? window.innerHeight;
      const progress = entries.map((entry) => readingProgress(entry.getBoundingClientRect().top - origin, height).toFixed(3));
      const states = cards.map((card) => cardState(
        card.dataset.cardState, card.getBoundingClientRect().top - origin, height,
      ));
      entries.forEach((entry, index) => {
        const value = progress[index];
        if (value !== undefined && value !== entry.style.getPropertyValue("--reading-progress")) {
          entry.style.setProperty("--reading-progress", value);
        }
      });
      cards.forEach((card, index) => {
        const next = states[index];
        if (next && next !== card.dataset.cardState) card.dataset.cardState = next;
      });
    };

    const schedule = () => {
      if (!pending && !preference.matches) pending = requestAnimationFrame(measure);
    };
    const refresh = () => {
      entries = Array.from(root.querySelectorAll<HTMLElement>("[data-home-entry], [data-study-entry]"));
      cards = Array.from(root.querySelectorAll<HTMLElement>("[data-work-card]"));
      if (preference.matches) {
        entries.forEach((entry) => entry.style.removeProperty("--reading-progress"));
        cards.forEach((card) => {
          if (card.dataset.cardState !== "pinned") delete card.dataset.cardState;
        });
      } else measure();
    };
    const pinFocusedCard = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      const card = event.target.closest<HTMLElement>("[data-work-card]");
      if (card) card.dataset.cardState = "pinned";
    };
    refresh();
    root.addEventListener("focusin", pinFocusedCard);
    const mutations = new MutationObserver(refresh);
    mutations.observe(root, { childList: true, subtree: true });
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    resize?.observe(root);
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(pending);
      mutations.disconnect();
      root.removeEventListener("focusin", pinFocusedCard);
      resize?.disconnect();
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", refresh);
      entries.forEach((entry) => entry.style.removeProperty("--reading-progress"));
      cards.forEach((card) => { delete card.dataset.cardState; });
    };
  }, []);
  return ref;
}
