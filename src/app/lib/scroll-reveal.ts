import { useLayoutEffect, useRef } from "react";

/** The first visible part of an item stays quiet at the foot of the screen.
 * Its entrance plays through the reading area and unwinds on the way back. */
export function readingProgress(top: number, height: number): number {
  if (height <= 0) return 1;
  return Math.max(0, Math.min(1, (height * 0.78 - top) / (height * 0.38)));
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
    let pending = 0;

    const measure = () => {
      pending = 0;
      if (preference.matches) return;
      const origin = viewport?.getBoundingClientRect().top ?? 0;
      const height = viewport?.clientHeight ?? window.innerHeight;
      const progress = entries.map((entry) => readingProgress(entry.getBoundingClientRect().top - origin, height).toFixed(3));
      entries.forEach((entry, index) => {
        const value = progress[index];
        if (value !== undefined && value !== entry.style.getPropertyValue("--reading-progress")) {
          entry.style.setProperty("--reading-progress", value);
        }
      });
    };

    const schedule = () => {
      if (!pending && !preference.matches) pending = requestAnimationFrame(measure);
    };
    const refresh = () => {
      entries = Array.from(root.querySelectorAll<HTMLElement>("[data-home-entry], [data-study-entry]"));
      if (preference.matches) entries.forEach((entry) => entry.style.removeProperty("--reading-progress"));
      else measure();
    };
    refresh();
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
      resize?.disconnect();
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", refresh);
      entries.forEach((entry) => entry.style.removeProperty("--reading-progress"));
    };
  }, []);
  return ref;
}
