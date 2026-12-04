import type { Fn } from "../interface/fn.ts";

/**
 * Checks if an object is a `Function`.
 *
 * @param fn the target object
 * @returns the query result
 */
export const isFunction = (fn?: unknown): fn is Fn => typeof fn === "function";
