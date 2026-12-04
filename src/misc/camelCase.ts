/**
 * Transforms a string to camel case.
 *
 * @param input source string
 * @returns the camel case string
 */
export const camelCase = (input: string): string =>
  input
    ?.trim()
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
      index === 0 ? word.toLowerCase() : word.toUpperCase(),
    )
    .replace(/\s+/g, "");
