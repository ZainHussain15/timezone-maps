import { useReducedMotion } from "framer-motion";

export function useMotionTokens() {
  const reduced = useReducedMotion();

  return {
    reduced,
    durationSm: reduced ? 0 : 0.18,
    durationMd: reduced ? 0 : 0.28,
    durationLg: reduced ? 0 : 0.38,
    spring: reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34, mass: 0.6 },
    hoverScale: reduced ? 1 : 1.02,
  };
}

