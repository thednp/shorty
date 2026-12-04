/** A custom event that carries the original event properties. */
export declare interface OriginalEvent extends CustomEvent<unknown> {
  readonly type: string;
  relatedTarget?: EventTarget & HTMLElement;
}
