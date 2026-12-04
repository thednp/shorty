/**
 * Shortcut for the `Element.dispatchEvent(Event)` method.
 *
 * @param element the target object
 * @param event the `Event` object
 * @returns the query result
 */
export const dispatchEvent = (element: EventTarget, event: Event): boolean =>
  element.dispatchEvent(event);
