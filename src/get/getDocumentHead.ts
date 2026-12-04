import { getDocument } from "./getDocument.ts";
/**
 * Returns the `document.head` or the `<head>` element.
 *
 * @param node the reference node
 * @returns the `<head>` of the node's parent document
 */
export const getDocumentHead = (node?: Node | Document | Window): HTMLElement =>
  getDocument(node).head;
