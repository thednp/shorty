import { isObject } from "./isObject.ts";

type NodeObject = object & { nodeType: number };

/**
 * Checks if an object is a `Node`.
 *
 * @see https://dom.spec.whatwg.org/#node
 *
 * @param node the target object
 * @returns the query result
 *
 * ```
 * ELEMENT_NODE = 1;
 * ATTRIBUTE_NODE = 2;
 * TEXT_NODE = 3;
 * CDATA_SECTION_NODE = 4;
 * ENTITY_REFERENCE_NODE = 5; // legacy
 * ENTITY_NODE = 6; // legacy
 * PROCESSING_INSTRUCTION_NODE = 7;
 * COMMENT_NODE = 8;
 * DOCUMENT_NODE = 9;
 * DOCUMENT_TYPE_NODE = 10;
 * DOCUMENT_FRAGMENT_NODE = 11;
 * ```
 */
export const isNode = (node?: unknown): node is Node => {
  if (!isObject(node)) return false;

  const { nodeType } = node as NodeObject;
  return typeof nodeType === "number" && nodeType >= 1 && nodeType <= 11;
};
