import { isElement } from "./isElement.ts";

/**
 * Checks if an element is an `HTMLElement`.
 *
 * @see https://dom.spec.whatwg.org/#node
 *
 * @param element the target object
 * @returns the query result
 */
export const isHTMLElement = (element?: unknown): element is HTMLElement =>
  isElement(element) && "offsetWidth" in element;
