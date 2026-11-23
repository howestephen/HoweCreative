import { useRef, useSyncExternalStore, type RefObject } from "react";
import { useReducedMotion, useScroll, useTransform, type MotionProps } from "motion/react";

const phoneWidth = "(max-width: 639px)";
const subscribeToPhoneWidth = (onChange: () => void) => {
  const media = window.matchMedia?.(phoneWidth);
  media?.addEventListener?.("change", onChange);
  return () => media?.removeEventListener?.("change", onChange);
};

export function useScrollReveal(distance = 10, opacity = 0.65, duration = 0.34) {
  const reducedMotion = useReducedMotion();
  const phone = useSyncExternalStore(
    subscribeToPhoneWidth,
    () => window.matchMedia?.(phoneWidth).matches ?? false,
    () => false,
  );
  if (reducedMotion || typeof IntersectionObserver === "undefined") return { initial: false } as const;

  return {
    initial: { opacity, transform: `translateY(${phone ? distance * 2 : distance}px)` },
    whileInView: { opacity: 1, transform: "translateY(0)" },
    // Start inside the viewport so a quick scroll doesn't consume the movement at the edge.
    viewport: phone ? { once: true, margin: "0px 0px -96px 0px" } : { once: true, amount: 0.2 },
    transition: phone
      ? { duration: 0.52, ease: "easeOut" }
      : { duration, ease: [0.23, 1, 0.32, 1] },
  } satisfies MotionProps;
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
