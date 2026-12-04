/**
 * Checks if a value is an `Object`.
 *
 * @param obj the target object
 * @returns the query result
 */
export const isObject = (obj?: unknown): obj is object =>
  obj !== null && obj !== undefined && typeof obj === "object";
