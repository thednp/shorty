import type { Fn } from "../interface/fn.ts";

type NormalValue = boolean | number | string | Fn | null;

/**
 * Normalizes a component option value into a `boolean`, `number`, `string`,
 * function, or `null`.
 *
 * @param value the input value
 * @returns the normalized value
 */
export const normalizeValue = (value?: unknown): NormalValue => {
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  if (value === null || value === "" || value === undefined || value === "null") return null;

  const numericValue = +(value as string);
  if (!Number.isNaN(numericValue)) return numericValue;

  return value as NormalValue;
};
