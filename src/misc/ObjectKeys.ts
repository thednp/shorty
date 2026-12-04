/**
 * Shortcut for `Object.keys()` static method.
 *
 * @see https://github.com/devinrhode2/ObjectTyped/blob/master/src/index.ts
 *
 * @param obj a target object
 * @returns an array with object keys
 */
export const ObjectKeys = <O extends Record<keyof O, unknown>>(obj: O) =>
  Object.keys(obj) as (keyof O)[];
