/**
 * Shortcut for `typeof SOMETHING === "number"`.
 *
 * @param num input value
 * @returns the query result
 */
export const isNumber = (num?: unknown): num is number => typeof num === "number";
