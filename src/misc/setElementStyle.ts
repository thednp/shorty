import { ObjectAssign } from "./ObjectAssign.ts";
import { ObjectEntries } from "./ObjectEntries.ts";
import type { CSS4Declaration } from "../interface/css4Declaration.d.ts";

/**
 * Shortcut for multiple uses of `HTMLElement.style.propertyName` method.
 *
 * @param element target element
 * @param styles attribute value
 */
export const setElementStyle = (element: Element, styles: Partial<CSS4Declaration>): void => {
  ObjectEntries(styles).forEach(([key, value]) => {
    const styleKey = key as string;

    if (value && styleKey.includes("--")) {
      // typescript allows getting the style of Element but not set?
      (element as HTMLElement).style.setProperty(styleKey, value);
    } else {
      const propObject: Partial<CSS4Declaration> = {};
      propObject[key] = value;
      ObjectAssign((element as HTMLElement).style, propObject);
    }
  });
};
