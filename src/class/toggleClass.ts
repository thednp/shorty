/**
 * Toggles a CSS class on `Element.classList`.
 *
 * @param element target element
 * @param classNAME class name to toggle
 * @param force when set, adds the class for `true` and removes it for `false`
 * @returns the resulting class state
 */
export const toggleClass = (element: Element, classNAME: string, force?: boolean): boolean =>
  element.classList.toggle(classNAME, force);
