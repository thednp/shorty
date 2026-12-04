/**
 * Removes one or more CSS classes from `Element.classList`.
 *
 * @param element target element
 * @param classNAME class name(s) to remove
 */
export const removeClass = (element: Element, ...classNAME: string[]): void => {
  element.classList.remove(...classNAME);
};
