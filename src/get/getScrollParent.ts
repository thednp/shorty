import { getDocument } from "./getDocument.ts";
import { getElementStyle } from "./getElementStyle.ts";
import { getParentNode } from "./getParentNode.ts";
import { isElement } from "../is/isElement.ts";

/** Matches CSS overflow values that create a scroll container. */
const scrollOverflow = /(auto|scroll|overlay)/;

/**
 * Checks if an element is a scroll container.
 *
 * @param element target element
 * @returns the query result
 */
const isScrollParent = (element: Element): boolean =>
  scrollOverflow.test(
    `${getElementStyle(element, "overflowX")} ${getElementStyle(element, "overflowY")}`,
  );

/**
 * Returns the nearest scrollable ancestor of a target element.
 *
 * The `<html>` element is returned when no scrollable ancestor exists.
 *
 * @param node the target element
 * @returns the nearest scrollable ancestor, or `null` when no node is given
 */
export const getScrollParent = (node?: Element | null): Element | null => {
  if (!node) return null;

  const doc = getDocument(node);
  let current: Node | null = node;

  while (current && current !== doc.documentElement) {
    if (isElement(current) && isScrollParent(current)) return current;
    current = getParentNode(current);
  }

  return doc.documentElement;
};
