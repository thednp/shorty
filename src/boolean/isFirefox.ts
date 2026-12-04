/**
 * Checks if the current browser is a Gecko browser. When this utility
 * was written, Gecko did not support `userAgentData`.
 *
 * @returns the query result
 */
export const isFirefox = (): boolean => !!navigator?.userAgent?.includes("Firefox");
