import { isElement } from "./isElement.ts";

/**
 * Checks if an element is rendered in the document.
 *
 * An element is considered visible when it is connected, does not have the
 * `hidden` attribute and its computed `display`, `visibility` and `opacity`
 * allow rendering.
 *
 * @param element target element
 * @returns the query result
 */
export const isVisible = (element?: Element | null): boolean => {
  if (!isElement(element) || !element.isConnected) return false;

  const { display, visibility, opacity } = getComputedStyle(element);

  return (
    !element.hasAttribute("hidden") &&
    display !== "none" &&
    visibility !== "hidden" &&
    visibility !== "collapse" &&
    opacity !== "0"
  );
};
