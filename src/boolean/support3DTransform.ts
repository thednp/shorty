const perspectiveProperties = ["webkitPerspective", "perspective"];

/**
 * Checks if the current browser supports CSS3 3D transforms.
 *
 * @returns the query result
 */
export const support3DTransform = (): boolean =>
  perspectiveProperties.some((p) => p in document.head.style);
