/** Cache of normalized CSS property names. */
const propertyCache = new Map<string, string>();

/**
 * Normalizes a CSS property name to its computed style key.
 *
 * @param property the css property
 * @returns the normalized css property name
 */
const toCSSProperty = (property: string): string => {
  const cached = propertyCache.get(property);
  if (cached !== undefined) return cached;

  const cssProperty = property
    .replace("webkit", "Webkit")
    .replace(/([A-Z])/g, "-$1")
    .toLowerCase();
  propertyCache.set(property, cssProperty);

  return cssProperty;
};

/**
 * Shortcut for `window.getComputedStyle(element).propertyName` static method.
 * The utility also works with prefixed properties like `"-webkit-transition"`
 * and CSS variables like `--bs-transition` via
 * `CSSStyleDeclaration.getPropertyValue()`.
 *
 * If `element` parameter is not an `Element`, `getComputedStyle` throws a
 * `ReferenceError`.
 *
 * @param element target `Element`
 * @param property the css property
 * @param pseudoElt pseudo-elements
 * @returns the css property value
 */
export const getElementStyle = (
  element: Element,
  property: string,
  pseudoElt?: string | null,
): string => getComputedStyle(element, pseudoElt).getPropertyValue(toCSSProperty(property));
