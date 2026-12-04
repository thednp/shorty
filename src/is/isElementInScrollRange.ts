import { getBoundingClientRect } from "../get/getBoundingClientRect.ts";
import { getDocumentElement } from "../get/getDocumentElement.ts";
import { isNode } from "./isNode.ts";

/**
 * Utility to determine if an `Element`
 * is partially visible in viewport.
 *
 * @param element target
 * @returns the query result
 */
export const isElementInScrollRange = (element?: Element): boolean => {
  if (!isNode(element)) return false;

  const { top, bottom } = getBoundingClientRect(element);
  const { clientHeight } = getDocumentElement(element);
  return top <= clientHeight && bottom >= 0;
};
