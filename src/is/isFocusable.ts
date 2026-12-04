import { getAttribute } from "../attr/getAttribute.ts";
import { matches } from "../selectors/matches.ts";
import { focusableSelector } from "../strings/focusableSelector.ts";
import { isElement } from "./isElement.ts";

/**
 * Checks if an element can receive keyboard focus.
 *
 * Disabled elements and elements with a negative `tabindex` are not focusable.
 *
 * @param element target element
 * @returns the query result
 */
export const isFocusable = (element?: Element | null): boolean => {
  if (!isElement(element) || element.hasAttribute("disabled")) return false;

  const tabindex = getAttribute(element, "tabindex");

  return matches(element, focusableSelector) && !(tabindex && Number(tabindex) < 0);
};
