import { getFocusableElements } from "../selectors/getFocusableElements.ts";
import { off } from "../event/off.ts";
import { on } from "../event/on.ts";
import { getDocument } from "../get/getDocument.ts";
import type { KeyboardEvent } from "../interface/event.d.ts";

/** Tracks elements that currently have a focus trap. */
const focusTrapMap = new Map<Element, boolean>();

/** An element that can receive focus inside a focus trap. */
export type FocusableElement =
  | HTMLAnchorElement
  | HTMLButtonElement
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLDataListElement
  | HTMLDetailsElement
  | HTMLSelectElement;

/**
 * Keyboard event handler that keeps focus inside the bound element by
 * cycling between its first and last focusable elements when `Tab` or
 * `Shift+Tab` is pressed.
 *
 * @param event the keyboard event
 */
export function handleKeyboardNavigation<T extends Element & EventTarget>(
  this: T,
  event: KeyboardEvent<T>,
): void {
  const { shiftKey, code } = event;
  const doc = getDocument(this);
  const focusableElements = getFocusableElements(this);

  if (!focusableElements.length) return;
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  if (code === "Tab") {
    if (shiftKey && doc.activeElement === firstFocusable) {
      lastFocusable.focus();
      event.preventDefault();
    } else if (!shiftKey && doc.activeElement === lastFocusable) {
      firstFocusable.focus();
      event.preventDefault();
    }
  }
}

/**
 * Checks if a given element has a focus trap.
 *
 * @param target the target element
 * @returns the query result
 */
export const hasFocusTrap = (target: Element): boolean => focusTrapMap.has(target);

/**
 * Adds a focus trap to the target element.
 *
 * @param target the target element
 */
export const addFocusTrap = (target: Element): void => {
  if (hasFocusTrap(target)) return;
  on(target, "keydown", handleKeyboardNavigation);
  focusTrapMap.set(target, true);
};

/**
 * Removes the focus trap from the target element.
 *
 * @param target the target element
 */
export const removeFocusTrap = (target: Element): void => {
  if (!hasFocusTrap(target)) return;
  off(target, "keydown", handleKeyboardNavigation);
  focusTrapMap.delete(target);
};

/**
 * Toggles the focus trap for the target element.
 *
 * @param target the target element
 */
export const toggleFocusTrap = (target: Element): void => {
  if (hasFocusTrap(target)) removeFocusTrap(target);
  else addFocusTrap(target);
};
