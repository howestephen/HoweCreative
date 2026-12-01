import { useLayoutEffect, useRef } from "react";

/** An item starts once its top is clear of the foot of the screen and is
 * fully in place while still in the lower half, so it is settled before it
 * is read. The entrance unwinds on the way back. */
export function readingProgress(top: number, height: number): number {
  if (height <= 0) return 1;
  return Math.max(0, Math.min(1, (height * 0.88 - top) / (height * 0.3)));
}

type CardState = "waiting" | "shown" | "settled" | "pinned";
const timedAnchors = "[data-work-card], .practice-grid > li, .career-list > li";

/** Start a timed arrival once a quarter of the viewport is below the anchor.
 * Keep it settled until the whole item has left through the bottom edge. */
export function cardState(previous: string | undefined, top: number, height: number, jumped = false): CardState {
  if (previous === "pinned") return previous;
  if (height <= 0) return "settled";
  if (top >= height) return "waiting";
  if (previous === "settled") return previous;
  // Hash navigation, restoration and a fast swipe can land directly inside
  // a group. Put that group in place immediately when it is already being read.
  if (top <= height * .48 && (jumped || previous !== "shown")) return "settled";
  if (previous === "shown" || top <= height * .75) return "shown";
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
    let lastScroll = viewport?.scrollTop ?? window.scrollY;

    const measure = () => {
      pending = 0;
      if (preference.matches) return;
      const origin = viewport?.getBoundingClientRect().top ?? 0;
      const height = viewport?.clientHeight ?? window.innerHeight;
      const scroll = viewport?.scrollTop ?? window.scrollY;
      const jumped = Math.abs(scroll - lastScroll) > height * .42;
      lastScroll = scroll;
      const progress = entries.map((entry) => readingProgress(entry.getBoundingClientRect().top - origin, height).toFixed(3));
      const states = cards.map((card) => cardState(
        card.dataset.cardState, card.getBoundingClientRect().top - origin, height, jumped,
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
      entries = Array.from(root.querySelectorAll<HTMLElement>("[data-home-entry], [data-study-entry]"))
        .filter((entry) => !entry.matches(timedAnchors));
      cards = Array.from(root.querySelectorAll<HTMLElement>(timedAnchors));
      if (preference.matches) {
        entries.forEach((entry) => entry.style.removeProperty("--reading-progress"));
        cards.forEach((card) => {
          if (card.dataset.cardState !== "pinned") delete card.dataset.cardState;
        });
      } else measure();
    };
    const pinFocusedCard = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) return;
      const card = event.target.closest<HTMLElement>(timedAnchors);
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
