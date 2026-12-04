import { isNode } from "./isNode.ts";

const mediaNames = ["SVG", "Image", "Video", "Canvas"];

/**
 * Checks if an element is an `<svg>` (or any type of SVG element),
 * `<img>`, `<video>` or `<canvas>`.
 *
 * *Tooltip* / *Popover* works different with media elements.
 *
 * @param element the target element
 * @returns the query result
 */
export const isMedia = (
  element?: unknown,
): element is SVGElement | HTMLImageElement | HTMLVideoElement | HTMLCanvasElement =>
  isNode(element) && mediaNames.some((name) => element.constructor.name.includes(name));
