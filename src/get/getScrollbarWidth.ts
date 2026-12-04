/** Cached scrollbar width. */
let scrollbarWidth: number | null = null;

/**
 * Returns the width of the browser scrollbar in pixels.
 *
 * The value is measured once and cached for subsequent calls.
 *
 * @returns the scrollbar width
 */
export const getScrollbarWidth = (): number => {
  if (scrollbarWidth !== null) return scrollbarWidth;

  const scrollbar = document.createElement("div");
  scrollbar.style.cssText =
    "position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;";
  document.body.append(scrollbar);
  scrollbarWidth = scrollbar.offsetWidth - scrollbar.clientWidth;
  scrollbar.remove();

  return scrollbarWidth;
};
