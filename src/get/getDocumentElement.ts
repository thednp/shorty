import { getDocument } from "./getDocument.ts";

/**
 * Returns the `document.documentElement` or the `<HTML>` element.
 *
 * @param node the reference node
 * @returns the parent `<HTML>` of the node's parent document
 */
export const getDocumentElement = (node?: Node | Document | Window): HTMLElement =>
  getDocument(node).documentElement;
