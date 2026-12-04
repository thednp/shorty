const animationProperties = ["webkitAnimation", "animation"];

/**
 * Checks if the current browser supports CSS3 animations.
 *
 * @returns the query result
 */
export const supportAnimation = (): boolean =>
  animationProperties.some((p) => p in document.head.style);
