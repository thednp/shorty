import { isString } from "../is/isString.ts";
import { getDocument } from "../get/getDocument.ts";
import { ObjectAssign } from "./ObjectAssign.ts";

/**
 * Shortcut for `document.createElement` method
 * which allows you to create a new `HTMLElement` for a given `tagName`
 * or based on an object with specific non-readonly attributes with string values:
 * `id`, `className`, `textContent`, `style`, etc.
 * If no compatible parameter value is provided, it returns `undefined`.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
 *
 * @param param `tagName` or object
 * @returns a new `HTMLElement`
 */
export const createElement = <T extends HTMLElement>(
  param?: string | Partial<T>,
): T | undefined => {
  if (!param) return undefined;

  if (isString(param)) {
    return getDocument().createElement(param) as T;
  }

  const { tagName } = param;
  const newElement = createElement(tagName as string);

  if (!newElement) return undefined;

  const attr = { ...(param as Record<string, unknown>) };
  delete attr.tagName;

  return ObjectAssign(newElement, attr) as unknown as T;
};
