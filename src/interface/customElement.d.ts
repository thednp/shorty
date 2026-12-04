/** A registered custom element with an attached shadow root. */
export declare interface CustomElement extends HTMLElement {
  shadowRoot: ShadowRoot;
  connectedCallback?: () => void;
  disconnectedCallback?: () => void;
  adoptedCallback?: () => void;
  attributeChangedCallback?: () => void;
}
