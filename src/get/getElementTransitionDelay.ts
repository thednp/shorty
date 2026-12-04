import { transitionDelay } from "../strings/transitionDelay.ts";
import { transitionProperty } from "../strings/transitionProperty.ts";
import { getElementStyle } from "./getElementStyle.ts";

/** Multipliers that normalize a CSS time unit to milliseconds. */
const timeScales = [1000, 1];

/**
 * Utility to get the computed `transitionDelay`
 * from Element in milliseconds.
 *
 * @param element target
 * @returns the `transitionDelay` value in milliseconds
 */
export const getElementTransitionDelay = (element: Element): number => {
  const propertyValue = getElementStyle(element, transitionProperty);
  const delayValue = getElementStyle(element, transitionDelay);
  const delayScale = timeScales[Number(delayValue.includes("ms"))];
  const duration =
    propertyValue && propertyValue !== "none" ? parseFloat(delayValue) * delayScale : 0;

  return duration || 0;
};
