/**
 * Shortcut for `typeof SOMETHING === "string"`.
 *
 * @param str input value
 * @returns the query result
 */
export const isString = (str?: unknown): str is string => typeof str === "string";
