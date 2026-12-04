import { isNode } from "./isNode.ts";

const tableNodeNames = ["TABLE", "TD", "TH"];

/**
 * Checks if a target element is a `<table>`, `<td>` or `<th>`.
 * This specific check is important for determining
 * the `offsetParent` of a given element.
 *
 * @param element the target element
 * @returns the query result
 */
export const isTableElement = (
  element?: unknown,
): element is HTMLTableElement | HTMLTableCellElement =>
  isNode(element) && tableNodeNames.includes(element.nodeName);
