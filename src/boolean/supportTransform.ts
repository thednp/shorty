const transformProperties = ["webkitTransform", "transform"];

/**
 * Checks if the current browser supports CSS3 transforms.
 *
 * @returns the query result
 */
export const supportTransform = (): boolean =>
  transformProperties.some((p) => p in document.head.style);
