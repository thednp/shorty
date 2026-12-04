import { animationDelay } from "../strings/animationDelay.ts";
import { animationName } from "../strings/animationName.ts";
import { getElementStyle } from "./getElementStyle.ts";

/** Multipliers that normalize a CSS time unit to milliseconds. */
const timeScales = [1000, 1];

/**
 * Utility to get the computed `animationDelay`
 * from Element in milliseconds.
 *
 * @param element target
 * @returns the `animationDelay` value in milliseconds
 */
export const getElementAnimationDelay = (element: Element): number => {
  const propertyValue = getElementStyle(element, animationName);
  const durationValue = getElementStyle(element, animationDelay);
  const durationScale = timeScales[Number(durationValue.includes("ms"))];
  const duration =
    propertyValue && propertyValue !== "none" ? parseFloat(durationValue) * durationScale : 0;
  return duration || 0;
};
