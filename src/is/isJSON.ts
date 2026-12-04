import { isString } from "./isString.ts";

/**
 * Checks if a string is a valid `JSON` string.
 *
 * @param str the target string
 * @returns the query result
 */
export const isJSON = (str?: string): boolean => {
  if (!isString(str)) return false;

  try {
    JSON.parse(str);
  } catch {
    return false;
  }
  return true;
};
