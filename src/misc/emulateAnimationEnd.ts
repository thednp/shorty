import { animationEndEvent } from "../strings/animationEndEvent.ts";
import { getElementAnimationDelay } from "../get/getElementAnimationDelay.ts";
import { getElementAnimationDuration } from "../get/getElementAnimationDuration.ts";
import { dispatchEvent } from "./dispatchEvent.ts";

/**
 * Utility to make sure callbacks are consistently called when animation ends.
 * If the event isn't triggered for any reason, a fallback mechanism triggers
 * it after the `animationDuration` + `animationDelay` period has expired.
 *
 * @param element target
 * @param handler `animationend` callback
 */
export const emulateAnimationEnd = (element: Element, handler: EventListener): void => {
  let called = 0;
  const endEvent = new Event(animationEndEvent);
  const duration = getElementAnimationDuration(element);
  const delay = getElementAnimationDelay(element);

  if (duration) {
    // Wrap the handler in on -> off callback
    const animationEndWrapper = (e: Event): void => {
      if (e.target === element) {
        handler.call(element, e);
        element.removeEventListener(animationEndEvent, animationEndWrapper);
        called = 1;
      }
    };
    element.addEventListener(animationEndEvent, animationEndWrapper);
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
