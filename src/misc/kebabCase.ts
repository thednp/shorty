/**
 * Transforms a string to kebab case.
 *
 * @param input source string
 * @returns the kebab case string
 */
export const kebabCase = (input: string): string =>
  input
    ?.trim()
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/\s+/g, "-")
    .toLowerCase();
