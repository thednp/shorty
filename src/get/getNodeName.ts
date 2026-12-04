import { isNode } from "../is/isNode.ts";

/**
 * Returns the lowercase `nodeName` of a given node, or `#document`
 * when the value is not a `Node`.
 *
 * @param node target node
 * @returns the node name
 */
export const getNodeName = (node: Node | Window): string =>
  isNode(node) ? node.nodeName.toLowerCase() : "#document";
