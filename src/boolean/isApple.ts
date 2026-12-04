import type { NavigatorUA } from "../interface/navigatorUA.d.ts";

/** Matches the `userAgentData` brands of Apple mobile devices. */
const appleBrands = /(iPhone|iPod|iPad)/;

/**
 * Checks if the current browser is an Apple browser.
 *
 * @returns the query result
 */
export const isApple = (): boolean =>
  !!(navigator as NavigatorUA)?.userAgentData?.brands.some((x) => appleBrands.test(x.brand)) ||
  appleBrands.test(navigator?.userAgent);
