/**
 * Checks if the user prefers reduced motion.
 *
 * @returns the query result
 */
export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
