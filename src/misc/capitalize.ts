/**
 * Capitalizes the first character of a string.
 *
 * @param input source string
 * @returns the capitalized string
 */
export const capitalize = (input: string): string =>
  input?.charAt(0).toUpperCase() + input?.slice(1);
