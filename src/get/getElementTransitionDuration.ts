import { transitionDuration } from "../strings/transitionDuration.ts";
import { transitionProperty } from "../strings/transitionProperty.ts";
import { getElementStyle } from "./getElementStyle.ts";

/** Multipliers that normalize a CSS time unit to milliseconds. */
const timeScales = [1000, 1];

/**
 * Utility to get the computed `transitionDuration`
 * from Element in milliseconds.
 *
 * @param element target
 * @returns the `transitionDuration` value in milliseconds
 */
export const getElementTransitionDuration = (element: Element): number => {
  const propertyValue = getElementStyle(element, transitionProperty);
  const durationValue = getElementStyle(element, transitionDuration);
  const durationScale = timeScales[Number(durationValue.includes("ms"))];
  const duration =
    propertyValue && propertyValue !== "none" ? parseFloat(durationValue) * durationScale : 0;

  return duration || 0;
};
