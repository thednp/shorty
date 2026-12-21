import { expect, it, describe, vi, afterEach } from "vite-plus/test";
import * as SHORTY from "../src/index.ts";
import "./fixtures/style.css";

describe("Shorty Library Tests - UTILITIES", () => {
  const wrapper = document.createElement("div");
  document.body.append(wrapper);

  afterEach(() => {
    wrapper.innerHTML = "";
    vi.useRealTimers();
  });

  it("toggleClass toggles and forces a class", () => {
    const { toggleClass } = SHORTY;
    const element = document.createElement("div");

    expect(toggleClass(element, "active")).to.be.true;
    expect(element.classList.contains("active")).to.be.true;
    expect(toggleClass(element, "active")).to.be.false;
    expect(toggleClass(element, "active", true)).to.be.true;
    expect(toggleClass(element, "active", false)).to.be.false;
  });

  it("getScrollParent finds the nearest scroll container", () => {
    const { getScrollParent } = SHORTY;

    expect(getScrollParent()).to.be.null;

    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.style.overflow = "auto";
    outer.append(inner);
    wrapper.append(outer);

    expect(getScrollParent(inner)).to.equal(outer);
    expect(getScrollParent(wrapper)).to.equal(document.documentElement);

    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    const shadowChild = document.createElement("div");
    shadow.append(shadowChild);
    wrapper.append(host);

    expect(getScrollParent(shadowChild)).to.equal(document.documentElement);
  });

  it("getScrollbarWidth returns a cached width", () => {
    const { getScrollbarWidth } = SHORTY;
    const width = getScrollbarWidth();

    expect(width).to.be.a("number");
    expect(getScrollbarWidth()).to.equal(width);
  });

  it("blocks constants resolve", () => {
    const { documentBody, documentElement, documentHead } = SHORTY;
    expect(documentBody).to.equal(document.body);
    expect(documentElement).to.equal(document.documentElement);
    expect(documentHead).to.equal(document.head);
  });

  it("prefersReducedMotion returns a boolean", () => {
    const { prefersReducedMotion } = SHORTY;

    expect(prefersReducedMotion()).to.be.a("boolean");
  });

  it("isVisible detects rendered elements", () => {
    const { isVisible } = SHORTY;
    const element = document.createElement("div");
    wrapper.append(element);

    expect(isVisible(element)).to.be.true;
    expect(isVisible()).to.be.false;
    expect(isVisible(document.createElement("div"))).to.be.false;

    element.style.display = "none";
    expect(isVisible(element)).to.be.false;
    element.style.display = "";

    element.style.visibility = "hidden";
    expect(isVisible(element)).to.be.false;
    element.style.visibility = "collapse";
    expect(isVisible(element)).to.be.false;
    element.style.visibility = "";

    element.style.opacity = "0";
    expect(isVisible(element)).to.be.false;
    element.style.opacity = "";

    element.setAttribute("hidden", "");
    expect(isVisible(element)).to.be.false;
  });

  it("isFocusable detects keyboard focusable elements", () => {
    const { isFocusable } = SHORTY;
    const button = document.createElement("button");
    const div = document.createElement("div");
    const link = document.createElement("a");
    const disabled = document.createElement("button");
    const negative = document.createElement("div");
    disabled.disabled = true;
    negative.tabIndex = -1;
    wrapper.append(button, div, link, disabled, negative);

    expect(isFocusable(button)).to.be.true;
    expect(isFocusable(div)).to.be.false;
    expect(isFocusable(link)).to.be.false;
    expect(isFocusable(disabled)).to.be.false;
    expect(isFocusable(negative)).to.be.false;
    expect(isFocusable()).to.be.false;

    link.href = "#";
    div.tabIndex = 0;

    expect(isFocusable(link)).to.be.true;
    expect(isFocusable(div)).to.be.true;
  });

  it("getFocusableElements returns focusable children", () => {
    const { getFocusableElements } = SHORTY;
    const container = document.createElement("div");
    const button = document.createElement("button");
    const disabled = document.createElement("button");
    const link = document.createElement("a");
    const hidden = document.createElement("input");
    const tabbable = document.createElement("div");
    disabled.disabled = true;
    link.href = "#";
    hidden.setAttribute("aria-hidden", "true");
    tabbable.tabIndex = 0;
    container.append(button, disabled, link, hidden, tabbable);
    wrapper.append(container);

    const elements = getFocusableElements(container);

    expect(elements).to.have.length(3);
    expect(elements.map((element) => element.tagName)).to.deep.equal(["BUTTON", "A", "DIV"]);
  });

  it("debounce delays calls and can be cancelled", () => {
    vi.useFakeTimers();
    const { debounce } = SHORTY;
    const spy = vi.fn();
    const debounced = debounce(spy, 100);

    debounced("a");
    debounced("b");
    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(99);
    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledOnce();
    expect(spy).toHaveBeenCalledWith("b");

    debounced("c");
    debounced.cancel();
    vi.advanceTimersByTime(100);
    expect(spy).toHaveBeenCalledOnce();
  });

  it("debounce can run on the leading edge", () => {
    vi.useFakeTimers();
    const { debounce } = SHORTY;
    const spy = vi.fn();
    const debounced = debounce(spy, 100, true);

    debounced("a");
    expect(spy).toHaveBeenCalledWith("a");

    debounced("b");
    expect(spy).toHaveBeenCalledOnce();

    vi.advanceTimersByTime(100);
    expect(spy).toHaveBeenCalledOnce();

    debounced("c");
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("throttle invokes immediately and trails the last call", () => {
    vi.useFakeTimers();
    const { throttle } = SHORTY;
    const spy = vi.fn();
    const throttled = throttle(spy, 100);

    throttled("a");
    expect(spy).toHaveBeenCalledWith("a");

    throttled("b");
    throttled("c");
    expect(spy).toHaveBeenCalledOnce();

    vi.advanceTimersByTime(100);
    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenLastCalledWith("c");
  });
});
