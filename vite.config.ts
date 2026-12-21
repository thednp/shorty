import { resolve } from "node:path";
import { defineConfig } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";
import pkg from "./package.json" with { type: "JSON" };

const NAME = "SHORTY";

const year = new Date().getFullYear();
const miniBanner = `/*! SHORTY $package v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["dist/**", "coverage/**", "experiments/**", "docs/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: ["dist/**", "coverage/**", "experiments/**", "docs/**", "test/**"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    clearMocks: false,
    css: true,
    globals: true,
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/**/*"],
    },
    browser: {
      locators: {
        // Vitest v4 compatibility: keep partial, case-insensitive locator matching.
        // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
        exact: false,
      },
      enabled: true,
      provider: playwright({}),
      instances: [{ browser: "chromium" }],
      ui: false,
      headless: true,
    },
  },
  base: "./",
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  pack: [
    {
      // IIFE (banner only on this format)
      format: "iife",
      banner: miniBanner.replace("$package", "IIFE"),
      entry: resolve(__dirname, "src/index.ts"),
      outputOptions: {
        codeSplitting: false,
        entryFileNames: "index.js",
        comments: false,
        globals: {
          [pkg.name]: NAME,
        },
      },
      platform: "browser",
      target: "esnext",
      sourcemap: true,
      minify: true,
      globalName: NAME,
    },
    // ESM
    {
      format: "esm",
      platform: "neutral",
      entry: resolve(__dirname, "src/index.ts"),
      target: "esnext",
      sourcemap: true,
      dts: {
        sourcemap: true,
        sideEffects: false,
      },
      outExtensions: () => ({ js: ".mjs", dts: ".d.mts" }),
      outputOptions: {
        codeSplitting: false,
        comments: { legal: true, annotation: true, jsdoc: true },
        globals: {
          [pkg.name]: NAME,
        },
      },
    },
    // No CJS build: packages are ESM-only (plus the IIFE browser bundle).
  ],
});
