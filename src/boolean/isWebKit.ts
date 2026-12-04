/**
 * Checks if the current browser is a WebKit browser.
 *
 * @returns the query result
 */
export const isWebKit = () => {
  if (typeof CSS === "undefined" || !CSS.supports) return false;
  return CSS.supports("-webkit-backdrop-filter", "none");
};
