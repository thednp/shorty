/**
 * Adds an event listener to an `EventTarget` object.
 *
 * @param element the target object
 * @param eventName the event name
 * @param listener the event listener
 * @param options the event listener options
 */
export const on = <T extends EventTarget, L = EventListener>(
  element: T,
  eventName: string,
  listener: L,
  options?: AddEventListenerOptions,
): void => {
  element.addEventListener(eventName, listener as EventListenerOrEventListenerObject, options);
};
