import { Data } from "./data.ts";

/**
 * An alias for `Data.get()` that returns the component instance
 * stored for a target element.
 *
 * @param target the target element
 * @param component the component name or key
 * @returns the stored instance or `null`
 */
export const getInstance = <T>(target: Element, component: string): T | null =>
  Data.get(target, component);
