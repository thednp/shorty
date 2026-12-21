import { expect, it, describe, vi, afterEach } from "vite-plus/test";
import { getExampleDOM } from "./fixtures/getExampleDom.ts";
import * as SHORTY from "../src/index.ts";
import "./fixtures/style.css";

describe("Shorty Library Tests - MISC", () => {
  const wrapper = document.createElement("div");
  document.body.append(wrapper);

  afterEach(async () => {
    wrapper.innerHTML = "";
  });

  it("Test misc folder - emulateTransitionEnd - no transition", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);

    const {
      dispatchEvent,
      emulateTransitionEnd,
      createCustomEvent,
      reflow,
      querySelector,
      setElementStyle,
      getElementStyle,
      removeClass,
      addClass,
      one,
    } = SHORTY;

    const el = querySelector(".alert", container) as HTMLElement;
    const btn = querySelector(".btn-close", el) as HTMLButtonElement;
    const alertHideEvent = createCustomEvent("hide-alert");

    setElementStyle(el, {
      transition: "none",
      transitionProperty: "none",
      transitionDuration: "0s",
      "transition-delay": "0s",
      "--transition-prop": "none",
    });

    expect(getElementStyle(el, "transitionProperty")).to.equal("none");
    expect(getElementStyle(el, "transition-duration")).to.equal("0s");
    expect(getElementStyle(el, "transitionDelay")).to.equal("0s");
    expect(getElementStyle(el, "--transition-prop")).to.equal("none");

    one(el, "hide-alert", function hideHandler(e: typeof alertHideEvent) {
      expect(e.target).to.equal(el);
      expect(e.relatedTarget).to.equal(btn);
    });

    one(btn, "click", function handleBtn(e) {
      expect(e.target).to.equal(btn);
      removeClass(el, "show");
      reflow(el);
      alertHideEvent.relatedTarget = btn;
      dispatchEvent(el, alertHideEvent);
      emulateTransitionEnd(el, function () {
        addClass(el, "show");
        vi.advanceTimersByTime(350);
      });
    });

    btn.click();
  });

  it("Test misc folder - emulateTransitionEnd - default", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);

    const {
      dispatchEvent,
      emulateTransitionEnd,
      createCustomEvent,
      reflow,
      querySelector,
      removeClass,
      addClass,
      one,
      focus,
    } = SHORTY;

    const el = querySelector(".alert", container) as HTMLElement;
    const btn = querySelector(".btn-close", el) as HTMLButtonElement;
    const alertHideEvent = createCustomEvent("hide-alert", { relatedTarget: null });

    one(el, "hide-alert", function hideHandler(e: typeof alertHideEvent) {
      expect(e.target).to.equal(el);
      expect(e.relatedTarget).to.equal(btn);
    });

    one(btn, "click", function handleBtn(e) {
      expect(e.target).to.equal(btn);
      removeClass(el, "show");
      reflow(el);
      alertHideEvent.relatedTarget = btn;
      dispatchEvent(el, alertHideEvent);
      emulateTransitionEnd(el, function () {
        addClass(el, "show");
        focus(btn, { preventScroll: false });
        console.log("transitionend triggered");
      });
      vi.advanceTimersByTime(350);
    });

    btn.click();
  });

  it("Can use focus trap", async () => {
    const container = getExampleDOM();
    const { focus, addFocusTrap, removeFocusTrap, toggleFocusTrap, focusableSelector } = SHORTY;
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);
    const element = container.querySelector<HTMLElement>(".alert")!;
    const firstFocusable = element.querySelector<SHORTY.FocusableElement>(focusableSelector)!;
    const table = container.querySelector<HTMLElement>("table")!;
    const doc = element.ownerDocument!;

    focus(firstFocusable);
    toggleFocusTrap(element);
    addFocusTrap(element);
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab", shiftKey: true }),
    );
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab", shiftKey: true }),
    );
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab", shiftKey: true }),
    );
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab", shiftKey: true }),
    );
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab", shiftKey: true }),
    );
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab" }));
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab" }));
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab" }));
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab" }));
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab", key: "Tab" }));
    // a keydown that is not `Tab` leaves the focus where it is
    element.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Enter", key: "Enter" }),
    );

    await vi.waitFor(() => {
      expect(element).to.contain(doc.activeElement);
    }, 50);
    toggleFocusTrap(element);
    removeFocusTrap(element);

    toggleFocusTrap(table);
    table.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Tab", shiftKey: true }),
    );
    table.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "Tab" }));
    // a keydown that is not `Tab` leaves the focus where it is
    table.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, code: "Enter", key: "Enter" }),
    );

    await vi.waitFor(() => {
      expect(element).to.contain(doc.activeElement);
    }, 50);
    toggleFocusTrap(table);
  });

  it("Test misc folder - emulateAnimationEnd - default", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    const { emulateAnimationEnd, getElementStyle, querySelector, addClass, setElementStyle } =
      SHORTY;
    await vi.waitFor(() => container.querySelector(".alert"), 200);

    const el = querySelector(".alert") as HTMLElement;
    // setElementStyle(el, { animationDuration: '0.1s' });

    addClass(el, "animate-test");
    emulateAnimationEnd(el, () => {
      console.log("animationend fired - default");
    });
    vi.advanceTimersByTime(351);

    await vi.waitFor(() => {
      expect(getElementStyle(el, "animationName"), "animationName").to.equal("animate-test");
      expect(getElementStyle(el, "animationDuration"), "animationDuration").to.equal("0.3s");
      expect(getElementStyle(el, "animationDelay"), "animationDelay").to.equal("0s");
    }, 352);
  });

  it("Test misc folder - emulateAnimationEnd - no duration", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);

    const { emulateAnimationEnd, setElementStyle, getElementStyle, querySelector, addClass } =
      SHORTY;

    const el = querySelector(".alert", container)!;
    // setElementStyle(el, { animationDuration: '0.1s' });
    setElementStyle(el, { animationDuration: "0s" });

    addClass(el, "animate-test");

    emulateAnimationEnd(el, () => {
      console.log("animationend fired no duration");
    });
    vi.advanceTimersByTime(15);

    await vi.waitFor(() => {
      expect(getElementStyle(el, "animationName"), "animationName").to.equal("animate-test");
      expect(getElementStyle(el, "animationDuration"), "animationDuration").to.equal("0s");
      expect(getElementStyle(el, "animationDelay"), "animationDelay").to.equal("0s");
    }, 16);
  });

  it("Test misc folder - everything else", async () => {
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);

    const {
      ArrayFrom,
      Float32ArrayFrom,
      Float64ArrayFrom,
      distinct,
      noop,
      ObjectHasOwn,
      ObjectEntries,
      ObjectAssign,
      ObjectKeys,
      ObjectValues,
      // ObjectDefineProperty,
      ObjectFromEntries,
      createElement,
      createElementNS,
      Data,
      getInstance,
      normalizeOptions,
      Timer,
      toLowerCase,
      toUpperCase,
      querySelector,
      getElementsByClassName,
      camelCase,
      capitalize,
      kebabCase,
    } = SHORTY;

    const el = querySelector(".alert", container)!;
    const table = querySelector(".table", container)!;
    const specialEl = container.ownerDocument.createElement("div");
    specialEl.setAttribute("data-bs-root-margin", "0x 0px 50%");
    specialEl.setAttribute("data-bs-threshold", "0.01 0.5 1");
    const specialDefaults = { rootMargin: "0px 0px 0px", threshold: "0.1 0.5 1" };

    const defaults = { op1: true, op2: true, op3: 5, title: null };
    const jsOps = { op1: false, op2: false, op3: 8, title: "something" };
    expect(capitalize("miau")).to.equal("Miau");
    expect(kebabCase("Miau Mono")).to.equal("miau-mono");
    expect(camelCase("miau mono")).to.equal("miauMono");
    expect(ObjectHasOwn(jsOps, "op3")).to.be.true;
    expect(ObjectHasOwn(jsOps, "momo")).to.be.false;
    // @ts-expect-error
    expect(ObjectHasOwn(null, "momo")).to.be.false;
    expect(normalizeOptions(el, defaults, {}, "bs"), "normalizeOptions(data)").to.deep.equal({
      op1: false,
      op2: true,
      op3: 10,
      title: null,
    });
    // @ts-expect-error
    expect(normalizeOptions(el, defaults, jsOps, "bs"), "normalizeOptions(js)").to.deep.equal({
      op1: false,
      op2: false,
      op3: 8,
      title: "something",
    });
    console.log(normalizeOptions(specialEl, specialDefaults, {}, "bs"));
    expect(
      normalizeOptions(specialEl, specialDefaults, {}, "bs"),
      "normalizeOptions(special)",
    ).to.deep.equal({
      threshold: "0.01 0.5 1",
      rootMargin: "0x 0px 50%",
    });
    expect(noop()).to.be.undefined;

    // @ts-expect-error
    Timer.set("el", noop, 150);
    Timer.set(el, () => console.log(el.tagName + " has timer of 150"), 150, "alert");
    // @ts-expect-error
    expect(Timer.get("el", "alert")).to.be.null;
    expect(Timer.get(el, "alert")).to.not.be.undefined;
    // @ts-expect-error
    Timer.clear("el", "alert");
    Timer.clear(el, "alert");
    expect(Timer.get(el, "alert")).to.be.null;

    Timer.set(el, () => console.log(el.tagName + " has timer of 250"), 250);
    expect(Timer.get(el)).to.not.be.null;
    Timer.clear(el);
    expect(Timer.get(el)).to.be.null;

    expect([0, 1, 1, 2, 3, 3].filter(distinct), "filter(DISTINCT)").to.deep.equal([0, 1, 2, 3]);

    expect(toLowerCase("textSample"), "toLowerCase(string)").to.equal("textsample");
    expect(toUpperCase("textSample"), "toUpperCase(string)").to.equal("TEXTSAMPLE");

    // expect(
    //   Object.defineProperty({ c: 3}, 'a', { value: {b: 1}, writable: true }),
    //   'ObjectDefineProperty(object1, prop, value)',
    // ).to.deep.equal({ c: 3, a: {b: 1} });
    expect(ObjectAssign({ c: 3 }, { a: 1, b: 2 }), "ObjectAssign(object1, object2)").to.deep.equal({
      a: 1,
      b: 2,
      c: 3,
    });
    expect(ObjectEntries({ a: 1, b: 2 }), "ObjectEntries(object)").to.deep.equal([
      ["a", 1],
      ["b", 2],
    ]);
    expect(ObjectKeys({ a: 1, b: 2 }), "ObjectKeys(object)").to.deep.equal(["a", "b"]);
    expect(ObjectValues({ a: 1, b: 2 }), "ObjectValues(object)").to.deep.equal([1, 2]);

    expect(Float32ArrayFrom([0, 1, 2, 3]), "Float32ArrayFrom(array)").to.be.instanceOf(
      Float32Array,
    );
    expect(Float64ArrayFrom([0, 1, 2, 3]), "Float64ArrayFrom(array)").to.be.instanceOf(
      Float64Array,
    );
    expect(Float64ArrayFrom([0, 1, 2, 3]).length, "Float64ArrayFrom(array)").to.eq(4);

    expect(ArrayFrom(new Float32Array([0, 1, 2, 3])), "ArrayFrom(Float32Array)").to.be.instanceOf(
      Array,
    );
    expect(ArrayFrom(new Float64Array([0, 1, 2, 3])), "Array(Float64Array)").to.be.instanceOf(
      Array,
    );
    expect(
      ArrayFrom(getElementsByClassName("table", container)),
      "ArrayFrom(HTMLCollection)",
    ).to.deep.equal([table]);

    expect(createElement(), "createElement()").to.be.undefined;
    expect(createElement("input"), "createElement(string)").to.be.instanceOf(HTMLInputElement);
    const parag = createElement({
      tagName: "p",
      className: "lead",
      innerText: "This is a newly created paragraph.",
    });
    expect(parag).to.be.instanceOf(HTMLParagraphElement);
    expect(parag?.className).to.contain("lead");
    expect(parag?.innerHTML).to.contain("This is a newly created paragraph.");
    expect(
      createElement({
        tagName: "p",
        textContent: "This is a newly created paragraph.",
      }),
      "createElement(object)",
    ).to.be.instanceOf(HTMLParagraphElement);
    // .and.contain('This is a newly created paragraph.');

    expect(
      createElement({
        className: "lead",
        innerText: "This is a newly created paragraph.",
      }),
      "createElement(incompleteObject)",
    ).to.be.undefined;

    expect(createElementNS(""), "createElementNS()").to.be.undefined;
    expect(
      createElementNS("http://www.w3.org/2000/svg", "svg"),
      "createElementNS(ns, string)",
    ).to.be.instanceOf(SVGElement);
    expect(
      createElementNS<HTMLButtonElement>("http://www.w3.org/1999/xhtml", {
        tagName: "button",
        className: "btn",
        innerText: "New Item",
        textContent: "New Item",
      }),
      "createElementNS(ns, object)",
    ).to.be.instanceOf(HTMLButtonElement);
    // .and.contain('btn')
    // .and.contain('New Item');

    expect(
      createElementNS<SVGPathElement & { d: string }>("http://www.w3.org/2000/svg", {
        tagName: "path",
        d: "M98,158l157,156L411,158l27,27L255,368L71,185L98,158z",
      }),
      "createElementNS(ns, object)",
    )
      .to.be.instanceOf(SVGPathElement)
      .and.have.property("d")
      .equal("M98,158l157,156L411,158l27,27L255,368L71,185L98,158z");

    expect(
      createElementNS<SVGPathElement & { d: string }>("http://www.w3.org/2000/svg", {
        tagName: "",
        className: "icon",
        d: "M98,158l157,156L411,158l27,27L255,368L71,185L98,158z",
      }),
      "createElementNS(ns, incompleteObject)",
    ).to.be.undefined;

    // @ts-expect-error
    Data.set(el);
    // @ts-expect-error
    expect(Data.get(el), "not enough params - Data.get(node)").to.be.null;

    // @ts-expect-error
    Data.set("str", "strKey", "data");
    // @ts-expect-error
    expect(Data.get("str", "strKey"), "not HTMLElement - Data.get(string, string, string)").to.be
      .null;

    Data.set(el, "Alert", { element: el });
    expect(Data.get(el, "Alert"), "Data.get(node, key)").to.deep.equal({ element: el });
    expect(getInstance(el, "Alert"), "getInstance(node, key)").to.deep.equal({ element: el });
    expect(Data.getAllFor("Alert")?.size, "Data.getAllFor(string).size").to.equal(1);

    Data.remove(el, "Alert");
    expect(Data.get(el, "Alert"), "removed - Data.get(node, string)").to.be.null;
    expect(getInstance(el, "Alert"), "removed - getInstance(node, string)").to.be.null;
    expect(Data.getAllFor("Alert"), "removed - Data.getAllFor(string)").to.be.null;
    Data.remove(el, "Alert");

    expect(
      ObjectFromEntries([
        ["a", 1],
        ["b", 2],
      ]),
    ).to.deep.equal({ a: 1, b: 2 });
  });
  it("Test misc folder - Data store", () => {
    const { Data } = SHORTY;
    const first = document.createElement("div");
    const second = document.createElement("div");

    // @ts-expect-error - invalid target
    Data.set(null, "Comp", { value: 1 });
    // @ts-expect-error - invalid target
    expect(Data.get(null, "Comp"), "Data.get(invalid)").to.be.null;

    Data.set(first, "Comp", { value: 1 });
    Data.set(first, "Comp", { value: 2 }); // reuse the existing instance map
    Data.set(second, "Comp", { value: 3 });

    expect(Data.get(first, "Comp"), "Data.get(first)").to.deep.equal({ value: 2 });
    expect(Data.get(second, "Comp"), "Data.get(second)").to.deep.equal({ value: 3 });
    expect(Data.getAllFor("Comp"), "Data.getAllFor()").to.have.length(2);

    Data.remove(first, "Comp"); // the component still has an instance
    expect(Data.get(first, "Comp"), "Data.get(removed)").to.be.null;
    expect(Data.getAllFor("Comp"), "Data.getAllFor()").to.have.length(1);

    Data.remove(second, "Comp"); // the component has no instances left
    expect(Data.getAllFor("Comp"), "Data.getAllFor()").to.be.null;

    // @ts-expect-error - unknown component
    Data.remove(first, "Unknown");
    expect(Data.getAllFor("Unknown"), "Data.getAllFor(unknown)").to.be.null;
  });

  it("Test misc folder - Timer", () => {
    vi.useFakeTimers();
    const { Timer, noop } = SHORTY;
    const element = document.createElement("div");
    const keyedElement = document.createElement("div");

    // a timer without a key
    Timer.set(element, noop, 100);
    expect(Timer.get(element), "Timer.get(no key)").to.be.a("number");

    // a keyed timer for an element that already has one
    Timer.set(keyedElement, noop, 100, "one");
    Timer.set(keyedElement, noop, 200, "two");
    expect(Timer.get(keyedElement, "one"), "Timer.get(key)").to.be.a("number");
    expect(Timer.get(keyedElement, "missing"), "Timer.get(missing key)").to.be.null;

    Timer.clear(keyedElement, "one"); // other keyed timers remain
    expect(Timer.get(keyedElement, "two"), "Timer.get(remaining key)").to.be.a("number");

    Timer.clear(keyedElement, "two"); // no keyed timers left
    expect(Timer.get(keyedElement, "two"), "Timer.get(cleared key)").to.be.null;

    Timer.clear(element); // a timer without a key
    expect(Timer.get(element), "Timer.get(cleared)").to.be.null;
    vi.useRealTimers();
  });

  it("Test misc folder - normalizeOptions", () => {
    const { normalizeOptions } = SHORTY;
    const container = getExampleDOM();
    wrapper.append(container);
    const element = container.querySelector<HTMLElement>(".alert")!;
    const defaults = { op1: true, op2: true, op3: 5, title: null };

    // @ts-expect-error - invalid target
    expect(normalizeOptions(null, defaults, {}), "normalizeOptions(invalid)").to.equal(defaults);

    const dataElement = container.ownerDocument.createElement("div");
    dataElement.setAttribute("data-root-margin", "0x 0px 50%");
    wrapper.append(dataElement);

    // dataset keys that do not use the component namespace
    expect(
      normalizeOptions(dataElement, { rootMargin: "0px", threshold: "0.1" }, {}),
      "normalizeOptions(no ns)",
    ).to.deep.equal({ rootMargin: "0x 0px 50%", threshold: "0.1" });

    // the namespace does not match the dataset keys
    expect(
      normalizeOptions(dataElement, { rootMargin: "0px" }, {}, "bs"),
      "normalizeOptions(unknown ns)",
    ).to.deep.equal({ rootMargin: "0x 0px 50%" });

    expect(
      normalizeOptions(element, defaults, {}),
      "normalizeOptions(no ns, no data)",
    ).to.deep.equal({ op1: true, op2: true, op3: 5, title: null });
  });

  it("Test misc folder - emulateTransitionEnd - descendant and fallback", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);
    const { emulateTransitionEnd, querySelector } = SHORTY;
    const element = querySelector<HTMLElement>(".alert", container)!;
    element.style.transition = "opacity 100ms linear";
    const descendant = document.createElement("span");
    element.append(descendant);
    let calls = 0;
    const handler = () => {
      calls += 1;
    };

    // an event triggered by a descendant must be ignored
    emulateTransitionEnd(element, handler);
    descendant.dispatchEvent(new Event("transitionend", { bubbles: true }));
    expect(calls, "emulateTransitionEnd(descendant)").to.equal(0);

    // the fallback timer calls the handler once the transition is over
    vi.advanceTimersByTime(150);
    expect(calls, "emulateTransitionEnd(fallback)").to.equal(1);

    // a real event must not be duplicated by the fallback timer
    emulateTransitionEnd(element, handler);
    element.dispatchEvent(new Event("transitionend"));
    expect(calls, "emulateTransitionEnd(event)").to.equal(2);
    vi.advanceTimersByTime(150);
    expect(calls, "emulateTransitionEnd(no duplicate)").to.equal(2);
    vi.useRealTimers();
  });

  it("Test misc folder - emulateAnimationEnd - descendant and fallback", async () => {
    vi.useFakeTimers();
    const container = getExampleDOM();
    wrapper.append(container);
    await vi.waitFor(() => container.querySelector(".alert"), 200);
    const { emulateAnimationEnd, querySelector } = SHORTY;
    const element = querySelector<HTMLElement>(".alert", container)!;
    element.style.animation = "animate-me 100ms ease";
    const descendant = document.createElement("span");
    element.append(descendant);
    let calls = 0;
    const handler = () => {
      calls += 1;
    };

    // an event triggered by a descendant must be ignored
    emulateAnimationEnd(element, handler);
    descendant.dispatchEvent(new Event("animationend", { bubbles: true }));
    expect(calls, "emulateAnimationEnd(descendant)").to.equal(0);

    // the fallback timer calls the handler once the animation is over
    vi.advanceTimersByTime(150);
    expect(calls, "emulateAnimationEnd(fallback)").to.equal(1);

    // a real event must not be duplicated by the fallback timer
    emulateAnimationEnd(element, handler);
    element.dispatchEvent(new Event("animationend"));
    expect(calls, "emulateAnimationEnd(event)").to.equal(2);
    vi.advanceTimersByTime(150);
    expect(calls, "emulateAnimationEnd(no duplicate)").to.equal(2);
    vi.useRealTimers();
  });
});
