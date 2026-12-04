import { isObject } from "./isObject.ts";

/**
 * Checks if a target object is `Window`.
 *
 * @param obj the target object
 * @returns the query result
 */
export const isWindow = (obj?: unknown): obj is Window =>
  isObject(obj) && obj.constructor.name === "Window";
