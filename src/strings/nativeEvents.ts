import { abortEvent as abort } from "./abortEvent.ts";
import { beforeunloadEvent as beforeunload } from "./beforeunloadEvent.ts";
import { blurEvent as blur } from "./blurEvent.ts";
import { changeEvent as change } from "./changeEvent.ts";
import { contextmenuEvent as contextmenu } from "./contextmenuEvent.ts";
import { DOMContentLoadedEvent as DOMContentLoaded } from "./DOMContentLoadedEvent.ts";
import { DOMMouseScrollEvent as DOMMouseScroll } from "./DOMMouseScrollEvent.ts";
import { errorEvent as error } from "./errorEvent.ts";
import { focusEvent as focus } from "./focusEvent.ts";
import { focusinEvent as focusin } from "./focusinEvent.ts";
import { focusoutEvent as focusout } from "./focusoutEvent.ts";
import { gesturechangeEvent as gesturechange } from "./gesturechangeEvent.ts";
import { gestureendEvent as gestureend } from "./gestureendEvent.ts";
import { gesturestartEvent as gesturestart } from "./gesturestartEvent.ts";
import { keydownEvent as keydown } from "./keydownEvent.ts";
import { keypressEvent as keypress } from "./keypressEvent.ts";
import { keyupEvent as keyup } from "./keyupEvent.ts";
import { loadEvent as load } from "./loadEvent.ts";
import { mouseclickEvent as click } from "./mouseclickEvent.ts";
import { mousedblclickEvent as dblclick } from "./mousedblclickEvent.ts";
import { mousedownEvent as mousedown } from "./mousedownEvent.ts";
import { mouseupEvent as mouseup } from "./mouseupEvent.ts";
import { mousehoverEvent as hover } from "./mousehoverEvent.ts";
import { mouseenterEvent as mouseenter } from "./mouseenterEvent.ts";
import { mouseleaveEvent as mouseleave } from "./mouseleaveEvent.ts";
import { mouseinEvent as mousein } from "./mouseinEvent.ts";
import { mouseoutEvent as mouseout } from "./mouseoutEvent.ts";
import { mouseoverEvent as mouseover } from "./mouseoverEvent.ts";
import { mousemoveEvent as mousemove } from "./mousemoveEvent.ts";
import { mousewheelEvent as mousewheel } from "./mousewheelEvent.ts";
import { moveEvent as move } from "./moveEvent.ts";
import { orientationchangeEvent as orientationchange } from "./orientationchangeEvent.ts";
import { pointercancelEvent as pointercancel } from "./pointercancelEvent.ts";
import { pointerdownEvent as pointerdown } from "./pointerdownEvent.ts";
import { pointerleaveEvent as pointerleave } from "./pointerleaveEvent.ts";
import { pointermoveEvent as pointermove } from "./pointermoveEvent.ts";
import { pointerupEvent as pointerup } from "./pointerupEvent.ts";
import { readystatechangeEvent as readystatechange } from "./readystatechangeEvent.ts";
import { resetEvent as reset } from "./resetEvent.ts";
import { resizeEvent as resize } from "./resizeEvent.ts";
import { selectEvent as select } from "./selectEvent.ts";
import { selectendEvent as selectend } from "./selectendEvent.ts";
import { selectstartEvent as selectstart } from "./selectstartEvent.ts";
import { scrollEvent as scroll } from "./scrollEvent.ts";
import { submitEvent as submit } from "./submitEvent.ts";
import { touchstartEvent as touchstart } from "./touchstartEvent.ts";
import { touchmoveEvent as touchmove } from "./touchmoveEvent.ts";
import { touchcancelEvent as touchcancel } from "./touchcancelEvent.ts";
import { touchendEvent as touchend } from "./touchendEvent.ts";
import { unloadEvent as unload } from "./unloadEvent.ts";

/**
 * A global namespace for all browser native events.
 */
export const nativeEvents = {
  DOMContentLoaded,
  DOMMouseScroll,
  abort,
  beforeunload,
  blur,
  change,
  click,
  contextmenu,
  dblclick,
  error,
  focus,
  focusin,
  focusout,
  gesturechange,
  gestureend,
  gesturestart,
  hover,
  keydown,
  keypress,
  keyup,
  load,
  mousedown,
  mousemove,
  mousein,
  mouseout,
  mouseenter,
  mouseleave,
  mouseover,
  mouseup,
  mousewheel,
  move,
  orientationchange,
  pointercancel,
  pointerdown,
  pointerleave,
  pointermove,
  pointerup,
  readystatechange,
  reset,
  resize,
  scroll,
  select,
  selectend,
  selectstart,
  submit,
  touchcancel,
  touchend,
  touchmove,
  touchstart,
  unload,
};
