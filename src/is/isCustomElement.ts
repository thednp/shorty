import { isHTMLElement } from "./isHTMLElement.ts";
import type { CustomElement } from "../interface/customElement.d.ts";

/**
 * Checks if an object is a `CustomElement`.
 *
 * @param element the target object
 * @returns the query result
 */
export const isCustomElement = <T extends CustomElement>(element?: unknown): element is T =>
  isHTMLElement(element) && !!(element as T).shadowRoot;
