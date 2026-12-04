import { noop } from "../misc/noop.ts";
import { one } from "../event/one.ts";
import { DOMContentLoadedEvent } from "../strings/DOMContentLoadedEvent.ts";

/**
 * Checks if the current browser supports passive event listeners.
 * In general, event options are not suited for scroll prevention.
 *
 * @see https://github.com/WICG/EventListenerOptions/blob/gh-pages/explainer.md#feature-detection
 * @returns the query result
 */
export const supportPassive = () => {
  let result = false;
  try {
    const opts = Object.defineProperty({}, "passive", {
      get: () => {
        result = true;
        return result;
      },
    });
    one(document, DOMContentLoadedEvent, noop, opts);
  } catch {
    // passive events are not supported
  }

  return result;
};
