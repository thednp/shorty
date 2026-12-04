import type { NavigatorUA } from "../interface/navigatorUA.d.ts";

const mobileBrands = /iPhone|iPad|iPod|Android/i;

/**
 * Checks if the current device is a mobile device.
 *
 * @returns the query result
 */
export const isMobile = (): boolean =>
  (navigator as NavigatorUA)?.userAgentData?.brands.some((x) => mobileBrands.test(x.brand)) ||
  mobileBrands.test(navigator?.userAgent) ||
  false;
