import { isNode } from "./isNode.ts";

/**
 * Checks if target is a `ShadowRoot`.
 *
 * @param element target
 * @returns the query result
 */
export const isShadowRoot = (element?: unknown): element is ShadowRoot =>
  isNode(element) && element.constructor.name === "ShadowRoot";
