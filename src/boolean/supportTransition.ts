const transitionProperties = ["webkitTransition", "transition"];

/**
 * Checks if the current browser supports CSS3 transitions.
 *
 * @returns the query result
 */
export const supportTransition = (): boolean =>
  transitionProperties.some((p) => p in document.head.style);
