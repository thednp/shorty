/**
 * Adds one or more CSS classes to `Element.classList`.
 *
 * @param element target element
 * @param classNAME class name(s) to add
 */
export const addClass = (element: Element, ...classNAME: string[]): void => {
  element.classList.add(...classNAME);
};
