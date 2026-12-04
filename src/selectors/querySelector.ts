import { getDocument } from "../get/getDocument.ts";
import { isElement } from "../is/isElement.ts";
import { isNode } from "../is/isNode.ts";

/**
 * Returns the first `Element` that matches a selector, or the target
 * element when one is provided.
 *
 * @param selector the input selector or target element
 * @param parent optional node to look into
 * @returns the `Element` or `null`
 */
export const querySelector = <T extends Element>(
  selector: T | string,
  parent?: ParentNode,
): T | null => {
  if (isElement(selector)) {
    return selector as T;
  }
  const lookUp = isNode(parent) ? parent : getDocument();

  return lookUp.querySelector<T>(selector as string);
};
