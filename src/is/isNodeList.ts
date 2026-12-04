import { isObject } from "./isObject.ts";

/**
 * Checks if an object is a `NodeList`.
 *
 * @param obj the target object
 * @returns the query result
 */
export const isNodeList = (obj?: unknown): obj is NodeList =>
  isObject(obj) && obj.constructor.name === "NodeList";
