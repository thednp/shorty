import { transitionEndEvent } from "../strings/transitionEndEvent.ts";
import { getElementTransitionDelay } from "../get/getElementTransitionDelay.ts";
import { getElementTransitionDuration } from "../get/getElementTransitionDuration.ts";
import { dispatchEvent } from "./dispatchEvent.ts";

/**
 * Utility to make sure callbacks are consistently called when transition ends.
 * If the event isn't triggered for any reason, a fallback mechanism triggers
 * it after the `transitionDuration` + `transitionDelay` period has expired.
 *
 * @param element element target
 * @param handler `transitionend` callback
 */
export const emulateTransitionEnd = (element: Element, handler: EventListener): void => {
  let called = 0;
  const endEvent = new Event(transitionEndEvent);
  const duration = getElementTransitionDuration(element);
  const delay = getElementTransitionDelay(element);

  if (duration) {
    // Wrap the handler in on -> off callback
    const transitionEndWrapper = (e: Event): void => {
      if (e.target === element) {
        handler.call(element, e);
        element.removeEventListener(transitionEndEvent, transitionEndWrapper);
        called = 1;
      }
    };
    element.addEventListener(transitionEndEvent, transitionEndWrapper);
    setTimeout(
      () => {
        if (!called) dispatchEvent(element, endEvent);
      },
      duration + delay + 17,
    );
  } else {
    handler.call(element, endEvent);
  }
};
