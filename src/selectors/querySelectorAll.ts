import { getDocument } from "../get/getDocument.ts";
import { isNode } from "../is/isNode.ts";

/**
 * A shortcut for `(document|Element).querySelectorAll`.
 *
 * @param selector the input selector
 * @param parent optional node to look into
 * @returns the query result
 */
export const querySelectorAll = <T extends Element>(
  selector: string,
  parent?: ParentNode,
): NodeListOf<T> => {
  const lookUp = isNode(parent) ? parent : getDocument();
  return lookUp.querySelectorAll<T>(selector);
};
