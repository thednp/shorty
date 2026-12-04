/**
 * Shortcut for `Object.fromEntries()` static method.
 *
 * @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
 *
 * @param entries a target entries object
 * @returns a new Object created from the specified entries in array format [key, value][]
 */
export const ObjectFromEntries = <K extends string, V>(entries: [K, V][]) =>
  Object.fromEntries(entries) as Record<K, V>;
