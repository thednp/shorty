import { isElement } from "../is/isElement.ts";
import { isHTMLElement } from "../is/isHTMLElement.ts";
import { getElementStyle } from "./getElementStyle.ts";
import { getParentNode } from "./getParentNode.ts";
import { getWindow } from "./getWindow.ts";
import { getDocumentElement } from "./getDocumentElement.ts";
import { isTableElement } from "../is/isTableElement.ts";
import { isWebKit } from "../boolean/isWebKit.ts";
import { matches } from "../selectors/matches.ts";
import { getNodeName } from "./getNodeName.ts";
import { isNode } from "../is/isNode.ts";

const topLayerSelectors = [":popover-open", ":modal"];
const willChangeProperties = ["transform", "perspective", "filter"];
const containProperties = ["paint", "layout", "strict", "content"];
const traversableNodeNames = ["html", "body", "#document"];

/** `container-type` values that do not create a containing block. */
const noContainerType = ["normal", ""];

/** `filter` / `backdrop-filter` values that do not create a containing block. */
const noFilter = ["none", ""];

/**
 * Checks if an element is statically positioned.
 *
 * @param element the target element
 * @returns the query result
 */
const isStaticPositioned = (element: Element): boolean =>
  getElementStyle(element, "position") === "static";

/**
 * Checks if an element is fixed positioned.
 *
 * @param element the target element
 * @returns the query result
 */
const isFixedPositioned = (element: Element): boolean =>
  getElementStyle(element, "position") === "fixed";

/**
 * Checks if an element is rendered in the top layer.
 *
 * @param element the target element
 * @returns the query result
 */
const isTopLayer = (element: Element): boolean =>
  topLayerSelectors.some((selector) => {
    try {
      return matches(element, selector);
    } catch {
      return false;
    }
  });

/**
 * Checks if an element or its computed style creates a containing block.
 *
 * @param element the target element
 * @returns the query result
 */
const isContainingBlock = (element: Element): boolean => {
  const webkit = isWebKit();
  const css = getComputedStyle(element);

  return (
    css.transform !== "none" ||
    css.perspective !== "none" ||
    !noContainerType.includes(css.containerType) ||
    (!webkit && !noFilter.includes(css.backdropFilter)) ||
    (!webkit && !noFilter.includes(css.filter)) ||
    willChangeProperties.some((value) => css.willChange.includes(value)) ||
    containProperties.some((value) => css.contain.includes(value))
  );
};

/**
 * Returns the containing block of a given element, when one exists.
 *
 * @param element the target element
 * @returns the containing block or `null`
 */
const getContainingBlock = (element: Element): Element | null => {
  let currentNode: Node | null = getParentNode(element);
  while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
    if (isContainingBlock(currentNode)) {
      return currentNode;
    } else if (isTopLayer(currentNode)) {
      return null;
    }

    currentNode = getParentNode(currentNode);
  }

  return null;
};

/**
 * Checks if a node is the last traversable node in the DOM tree.
 *
 * @param node the target node
 * @returns the query result
 */
const isLastTraversableNode = (node: Node): boolean =>
  traversableNodeNames.includes(getNodeName(node));

/**
 * Returns the raw `offsetParent` of a given element, when one exists.
 *
 * @param element the target element
 * @returns the offset parent or `null`
 */
const getTrueOffsetParent = (element: Element): Element | null => {
  if (!isHTMLElement(element) || isFixedPositioned(element)) {
    return null;
  }

  let rawOffsetParent = element.offsetParent;

  if (getDocumentElement(element) === rawOffsetParent) {
    rawOffsetParent = rawOffsetParent.ownerDocument.body;
  }

  return rawOffsetParent;
};

/**
 * Returns the `offsetParent` for a given target.
 *
 * @see https://github.com/floating-ui/floating-ui
 *
 * @param element the target node
 * @returns the offset parent node
 */
export const getOffsetParent = (element: Element): Element | Window | null => {
  const win = getWindow(element);

  if (!isNode(element) || isTopLayer(element)) {
    return win;
  }

  if (!isHTMLElement(element)) {
    let svgOffsetParent = getParentNode(element);
    while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
      if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
        return svgOffsetParent;
      }
      svgOffsetParent = getParentNode(svgOffsetParent);
    }
    return win;
  }

  let offsetParent = getTrueOffsetParent(element);

  while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
    offsetParent = getTrueOffsetParent(offsetParent);
  }

  if (
    offsetParent &&
    isLastTraversableNode(offsetParent) &&
    isStaticPositioned(offsetParent) &&
    !isContainingBlock(offsetParent)
  ) {
    return win;
  }

  return offsetParent || getContainingBlock(element) || win;
};
