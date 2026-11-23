import { useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";

/** Observe the stationary heading, move only its text. Pixels keep the reading
 *  threshold proportional to viewport height in both portrait and landscape. */
export function useHomeReveals() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!root.current || typeof IntersectionObserver === "undefined") return;
    const headings = root.current.querySelectorAll<HTMLElement>("[data-home-entry]");
    let observer: IntersectionObserver;
    let resizeTimer: number;
    const observe = () => {
      observer?.disconnect();
      const inset = Math.round(window.innerHeight * 0.27);
      observer = new IntersectionObserver((entries, activeObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const heading = entry.target as HTMLElement;
          heading.dataset.arrived = "true";
          activeObserver.unobserve(heading);
        }
      }, { rootMargin: `0px 0px -${inset}px 0px` });
      for (const heading of headings) {
        if (heading.dataset.arrived !== "true") observer.observe(heading);
      }
    };
    // Mobile browser chrome can emit a series of resizes during one flick.
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(observe, 150);
    };
    for (const heading of headings) heading.dataset.arrived = "false";
    observe();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      for (const heading of headings) delete heading.dataset.arrived;
    };
  }, []);
  return root;
}

export function useStudyScrollReveal<T extends HTMLElement>(
  viewport: RefObject<HTMLDivElement | null>,
  distance: number,
  initialOpacity: number,
) {
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: viewport,
    target: ref,
    offset: ["start 70%", "start 40%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [initialOpacity, 1]);
  const transform = useTransform(scrollYProgress, [0, 1], [`translateY(${distance}px)`, "translateY(0px)"]);

  return { ref, style: reducedMotion ? undefined : { opacity, transform } };
}
