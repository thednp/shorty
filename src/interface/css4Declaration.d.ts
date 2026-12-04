/** A CSS declaration object that also accepts CSS custom properties. */
export declare interface CSS4Declaration extends Exclude<
  () => string | symbol,
  CSSStyleDeclaration
> {
  [key: string]: string;
}
