/**
 * Removes an event listener from an `EventTarget` object.
 *
 * @param element the target object
 * @param eventName the event name
 * @param listener the event listener
 * @param options the event listener options
 */
export const off = <T extends EventTarget, L = EventListener>(
  element: T,
  eventName: string,
  listener: L,
  options?: AddEventListenerOptions,
): void => {
  element.removeEventListener(eventName, listener as EventListenerOrEventListenerObject, options);
};
