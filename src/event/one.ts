import { on } from "./on.ts";
import { off } from "./off.ts";
import type { NativeEventHandler } from "../interface/event.d.ts";

/**
 * Adds an event listener to an `EventTarget` object and removes it
 * once the callback is called.
 *
 * @param element the target object
 * @param eventName the event name
 * @param listener the event listener
 * @param options the event listener options
 */
export const one = <T extends EventTarget, L = EventListener>(
  element: T,
  eventName: string,
  listener: L,
  options?: AddEventListenerOptions,
): void => {
  /** Wrap the listener for easy on -> off */
  const handlerWrapper: NativeEventHandler<T> = (e) => {
    (listener as NativeEventHandler<T>).call(element, e);
    off(element, eventName, handlerWrapper, options);
  };
  on(element, eventName, handlerWrapper, options);
};
