import { animationDuration } from "../strings/animationDuration.ts";
import { animationName } from "../strings/animationName.ts";
import { getElementStyle } from "./getElementStyle.ts";

/** Multipliers that normalize a CSS time unit to milliseconds. */
const timeScales = [1000, 1];

/**
 * Utility to get the computed `animationDuration`
 * from `Element` in milliseconds.
 *
 * @param element target
 * @returns the `animationDuration` value in milliseconds
 */
export const getElementAnimationDuration = (element: Element): number => {
  const propertyValue = getElementStyle(element, animationName);
  const durationValue = getElementStyle(element, animationDuration);
  const durationScale = timeScales[Number(durationValue.includes("ms"))];
  const duration =
    propertyValue && propertyValue !== "none" ? parseFloat(durationValue) * durationScale : 0;

  return duration || 0;
};
