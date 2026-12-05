import { expect, it, describe } from "vite-plus/test";
import pkg from "../package.json";
import * as ESM from "../dist/index.mjs";
import "../dist/index.js";
import "./fixtures/style.css";

const SHORTY_GLOBAL = (globalThis as unknown as { SHORTY: typeof ESM }).SHORTY;

describe("Shorty dist smoke test", () => {
  it("ESM build (dist/index.mjs) exports the public API", () => {
    expect(ESM.version, "version").to.equal(pkg.version);
    expect(ESM.isElement(document.body), "isElement").to.be.true;
    expect(ESM.isVisible(document.body), "isVisible").to.be.true;
    expect(ESM.isFocusable(document.createElement("button")), "isFocusable").to.be.true;
    expect(ESM.prefersReducedMotion(), "prefersReducedMotion").to.be.a("boolean");
    expect(ESM.getScrollbarWidth(), "getScrollbarWidth").to.be.a("number");
    expect(ESM.toggleClass).to.be.a("function");
    expect(ESM.debounce).to.be.a("function");
    expect(ESM.throttle).to.be.a("function");
    expect(ESM.getScrollParent).to.be.a("function");
    expect(ESM.getFocusableElements(document.body), "getFocusableElements").to.be.an("array");
    expect(ESM.documentBody, "documentBody").to.equal(document.body);
  });

  it("UMD build (dist/index.js) exposes the SHORTY global", () => {
    expect(SHORTY_GLOBAL, "SHORTY global is defined").to.exist;
    expect(Object.keys(SHORTY_GLOBAL).length, "export count").to.be.greaterThan(200);
    expect(SHORTY_GLOBAL.version, "version").to.equal(pkg.version);
    expect(SHORTY_GLOBAL.isElement(document.body), "isElement").to.be.true;
    expect(SHORTY_GLOBAL.addClass).to.be.a("function");
    expect(SHORTY_GLOBAL.waitForTransitionEnd, "removed utility").to.be.undefined;

    const element = document.createElement("div");
    document.body.append(element);
    SHORTY_GLOBAL.addClass(element, "smoke-test");
    expect(SHORTY_GLOBAL.hasClass(element, "smoke-test")).to.be.true;
    SHORTY_GLOBAL.toggleClass(element, "smoke-test");
    expect(SHORTY_GLOBAL.hasClass(element, "smoke-test")).to.be.false;
    element.remove();
  });
});
