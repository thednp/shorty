/** Touch support probes for the `window` and `navigator` objects. */
const touchSupport = ["ontouchstart" in window, "msMaxTouchPoints" in navigator];

/**
 * Checks if the current browser supports touch events.
 *
 * @returns the query result
 */
export const supportTouch = (): boolean => touchSupport.includes(true);
