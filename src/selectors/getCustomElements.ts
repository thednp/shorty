import { isCustomElement } from "../is/isCustomElement.ts";
import { getElementsByTagName } from "./getElementsByTagName.ts";

/**
 * Returns an `Array` of `Node` elements that are registered as
 * `CustomElement`.
 *
 * @see https://stackoverflow.com/questions/27334365/how-to-get-list-of-registered-custom-elements
 *
 * @param parent parent to look into
 * @returns the query result
 */
export const getCustomElements = (parent?: ParentNode): Element[] => {
  const collection = getElementsByTagName("*", parent);

  return [...collection].filter(isCustomElement);
};
