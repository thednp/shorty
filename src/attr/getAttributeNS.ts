/**
 * Shortcut for `Element.getAttributeNS()` method.
 *
 * @param ns attribute namespace
 * @param element target element
 * @param att attribute name
 * @returns attribute value
 */
export const getAttributeNS = (ns: string, element: Element, att: string): string | null =>
  element.getAttributeNS(ns, att);
