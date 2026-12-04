import { getDocumentElement } from "../get/getDocumentElement.ts";

/**
 * Checks if a page is Right To Left Language. When an optional `Node`
 * parameter is provided, the utility looks at the `dir` attribute of
 * the `<html>` element in that node's document.
 *
 * @param node the target
 * @returns the query result
 */
export const isRTL = (node?: Node): boolean => getDocumentElement(node).dir === "rtl";
