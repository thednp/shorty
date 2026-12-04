import { isObject } from "./isObject.ts";

/**
 * Checks if an object is an `HTMLCollection`.
 *
 * @param obj the target object
 * @returns the query result
 */
export const isHTMLCollection = (obj?: unknown): obj is HTMLCollection =>
  isObject(obj) && obj.constructor.name === "HTMLCollection";
