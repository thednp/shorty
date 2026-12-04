import { getAttribute } from "../attr/getAttribute.ts";
import { hasAttribute } from "../attr/hasAttribute.ts";
import { ariaHidden } from "../strings/ariaHidden.ts";
import { focusableSelector } from "../strings/focusableSelector.ts";
import type { FocusableElement } from "../misc/focusTrap.ts";
import { querySelectorAll } from "./querySelectorAll.ts";

/**
 * Returns the focusable elements inside a container.
 *
 * Elements with the `disabled` attribute or a truthy `aria-hidden` attribute
 * are excluded.
 *
 * @param container the container element
 * @returns an array with the focusable elements
 */
export const getFocusableElements = (container: Element): FocusableElement[] =>
  [...querySelectorAll<FocusableElement>(focusableSelector, container)].filter(
    (element) => !hasAttribute(element, "disabled") && !getAttribute(element, ariaHidden),
  );
