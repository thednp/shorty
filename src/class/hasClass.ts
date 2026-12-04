/**
 * Checks if an element has a given CSS class.
 *
 * @param element target element
 * @param classNAME class name to check
 * @returns the query result
 */
export const hasClass = (element: Element, classNAME: string): boolean =>
  element.classList.contains(classNAME);
