import { defineConfig, type UserConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

const pkg = await import("./package.json", { with: { type: "json" } }).then((m) => m.default);
const year = new Date().getFullYear();
const banner = `/*!
* @thednp/shorty $package v${pkg.version} (${pkg.homepage})
* Copyright ${year} © ${pkg.author}
* Licensed under MIT (https://github.com/thednp/shorty/blob/master/LICENSE)
*/`;
const miniBanner = `/*! @thednp/shorty $package v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */
"use strict";`;

const packConfig: UserConfig["pack"] = [
  {
    deps: {
      // tsdown <0.23 compatibility: resolve external dependency subpaths.
      // Remove to preserve subpath imports as written (the new default).
      // https://tsdown.dev/options/dependencies#deps-resolvedepsubpath
      resolveDepSubpath: true,
    }, // ES
    entry: {
      index: "src/index.ts",
    },
    target: "esnext",
    platform: "neutral",
    outExtensions: () => ({ js: ".mjs", dts: ".d.mts" }),
    format: ["esm"],
    dts: { emitJs: true, sideEffects: false, sourcemap: true },
    clean: true,
    sourcemap: true,
    globalName: "SHORTY",
    banner: banner.replace("$package", "ESM"),
  },
  {
    deps: {
      // tsdown <0.23 compatibility: resolve external dependency subpaths.
      // Remove to preserve subpath imports as written (the new default).
      // https://tsdown.dev/options/dependencies#deps-resolvedepsubpath
      resolveDepSubpath: true,
    }, // UMD
    entry: {
      index: "src/index.ts",
    },
    outputOptions: {
      entryFileNames: "index.js",
    },
    target: "esnext",
    platform: "browser",
    minify: true,
    // exports: true,
    dts: false,
    format: ["umd"],
    sourcemap: true,
    banner: miniBanner.replace("$package", "UMD"),
    globalName: "SHORTY",
  },
];

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    css: true,
    globals: true,
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/**/*.{ts,tsx}"],
    },
    browser: {
      locators: {
        // Vitest v4 compatibility: keep partial, case-insensitive locator matching.
        // Remove after updating locators for full, case-sensitive matches.
        // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
        // https://vitest.dev/guide/migration/#locators-are-strict-by-default
        exact: false,
      },
      enabled: true,
      provider: playwright({}),
      instances: [{ browser: "chromium" }],
      ui: false,
      headless: true,
    },
  },
  pack: packConfig,
  fmt: {
    ignorePatterns: ["dist/**", "coverage/**", "test/fixtures/style.css"],
  },
  lint: {
    ignorePatterns: ["dist/**", "test/**", "coverage/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
