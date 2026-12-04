import { getDocument } from "./getDocument.ts";

/**
 * Returns the `document.body` or the `<body>` element.
 *
 * @param node the reference node
 * @returns the parent `<body>` of the specified node
 */
export const getDocumentBody = (node?: Node | Document | Window): HTMLElement =>
  getDocument(node).body;
