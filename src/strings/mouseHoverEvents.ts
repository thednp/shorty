/** Mouse hover event pairs, indexed by `mouseenter` support. */
const hoverEventPairs = [
  ["mouseover", "mouseout"], // legacy browsers
  ["mouseenter", "mouseleave"], // modern browsers
];

/**
 * A global namespace for mouse hover events.
 */
export const mouseHoverEvents = hoverEventPairs[Number("onmouseleave" in document)];
