/**
 * Utility to force re-paint of an `HTMLElement` target.
 *
 * @param element is the target
 * @returns the `Element.offsetHeight` value
 */
export const reflow = (element: HTMLElement): number => element.offsetHeight;
