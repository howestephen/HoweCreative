import { useReducedMotion, type MotionProps } from "motion/react";

export function useScrollReveal(distance = 10, opacity = 0.65) {
  const reducedMotion = useReducedMotion();
  const canReveal = !reducedMotion && typeof IntersectionObserver !== "undefined";

  return {
    initial: canReveal ? { opacity, transform: `translateY(${distance}px)` } : false,
    whileInView: { opacity: 1, transform: "translateY(0)" },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.34, ease: [0.23, 1, 0.32, 1] },
  } satisfies MotionProps;
}
