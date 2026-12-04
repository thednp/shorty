import { isHTMLElement } from "./isHTMLElement.ts";

/**
 * Checks if a target element is an `<img>`.
 *
 * @param element the target element
 * @returns the query result
 */
export const isHTMLImageElement = (element?: unknown): element is HTMLImageElement =>
  isHTMLElement(element) && element.tagName === "IMG";
