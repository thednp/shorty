import { getDocument } from "../get/getDocument.ts";

/**
 * Returns an `HTMLElement` that matches the id in the document.
 * Within multiple `<iframe>` elements, a `context` parameter
 * would decisively locate the correct element.
 *
 * @param id the ID selector
 * @param context an element in its document or document
 * @returns the requested element
 */
export const getElementById = (id: string, context?: Node): HTMLElement | null =>
  getDocument(context).getElementById(id);
