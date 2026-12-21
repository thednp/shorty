import { expect, it, describe, vi } from "vite-plus/test";
import * as SHORTY from "../src/index.ts";

describe("Shorty Library Tests - BOOL", () => {
  it("Test boolean folder", () => {
    const {
      isApple,
      isMobile,
      isFirefox,
      isWebKit,
      support3DTransform,
      supportAnimation,
      supportPassive,
      supportTouch,
      supportTransform,
      supportTransition,
    } = SHORTY;

    expect(isApple(), "isApple").to.be.false;
    expect(isMobile(), "isMobile").to.be.false;
    expect(isFirefox(), "isFirefox").to.be.false;
    expect(support3DTransform(), "support3DTransform").to.be.true;
    expect(supportAnimation(), "supportAnimation").to.be.true;
    expect(supportPassive(), "supportPassive").to.be.true;
    expect(supportTouch(), "supportTouch").to.be.false;
    expect(supportTransform(), "supportTransform").to.be.true;
    expect(supportTransition(), "supportTransition").to.be.true;
    expect(isWebKit(), "isWebKit").to.be.false;
  });

  it("Test boolean folder - legacy browsers", () => {
    const { isWebKit, supportPassive } = SHORTY;
    const addEventListener = document.addEventListener;

    // a browser without the `CSS` object
    vi.stubGlobal("CSS", undefined);
    expect(isWebKit(), "isWebKit(no CSS)").to.be.false;

    // a browser without `CSS.supports`
    vi.stubGlobal("CSS", {});
    expect(isWebKit(), "isWebKit(no CSS.supports)").to.be.false;

    vi.unstubAllGlobals();
    expect(isWebKit(), "isWebKit(CSS.supports)").to.be.a("boolean");

    // a browser whose `addEventListener` rejects passive options
    document.addEventListener = () => {
      throw new Error("passive options are not supported");
    };
    expect(supportPassive(), "supportPassive(unsupported)").to.be.false;

    document.addEventListener = addEventListener;
    expect(supportPassive(), "supportPassive(supported)").to.be.true;
  });
});
