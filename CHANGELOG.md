# Changelog

All notable changes to this project are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/).

## [2.1.2] - 2026-12-06

### Changed

- **Bundle banners** - the license banner is no longer emitted on ESM (`dist/index.mjs`) or CJS builds; it is only preserved on IIFE/UMD bundles (`dist/index.js`) via the `miniBanner` output option. This keeps tree-shakeable ESM output clean of header comments while retaining the copyright banner on the global-namespace UMD build.

## [2.1.1] - 2026-12-05

### Changed

- **npm package contents** - the `wiki/` documentation is now included in the published package (`files`).

### Fixed

- **`Timer`** - removed leftover `@legal` / `@license` test comments from `src/misc/timer.ts`. Because `@license` comments are treated as legal comments, they were preserved in both the ESM and UMD bundles (`dist/index.mjs`, `dist/index.js`) and all sourcemaps, even though `src/` was otherwise comment-free.
- **dist** - rebuilt from the cleaned source, so the published bundles and their sourcemaps no longer contain any test or instrumentation comments.

## [2.1.0] - 2026-12-04

### Added

- **`getScrollParent`** (`src/get/getScrollParent.ts`) - returns the nearest scrollable ancestor of a target element, falling back to the `<html>` element.
- **`getScrollbarWidth`** (`src/get/getScrollbarWidth.ts`) - returns the browser scrollbar width in pixels, measured once and cached.
- **`getFocusableElements`** (`src/selectors/getFocusableElements.ts`) - returns the focusable elements inside a container, excluding `disabled` and `aria-hidden` elements.
- **`isFocusable`** (`src/is/isFocusable.ts`) - checks if an element can receive keyboard focus.
- **`isVisible`** (`src/is/isVisible.ts`) - checks if an element is connected and rendered, including the `hidden` attribute and computed `display`, `visibility` and `opacity`.
- **`prefersReducedMotion`** (`src/boolean/prefersReducedMotion.ts`) - checks the user's reduced motion preference.
- **`debounce`** (`src/misc/debounce.ts`) - returns a debounced function with an optional leading edge call and a `cancel()` method.
- **`throttle`** (`src/misc/throttle.ts`) - returns a throttled function that invokes immediately, then trails the last call of each window.
- **`toggleClass`** (`src/class/toggleClass.ts`) - toggles a class on `Element.classList` with an optional `force` parameter.
- **`dist` smoke test** (`test/dist-smoke.test.ts`) - loads the built ESM (`dist/index.mjs`) and UMD (`dist/index.js`) bundles in a real browser and asserts the public API, the `version` export and the `SHORTY` global, so the test suite validates the published artifacts and not just the source; the validation order is now `vp pack` before `vp test`.

### Changed

- **Dist filenames** - the ESM build is published as `dist/index.mjs` (with `dist/index.d.mts` for types) and the UMD build as `dist/index.js`. Update CDN references from `dist/index.umd.js` to `dist/index.js`, and from `dist/index.js` to `dist/index.mjs` for ESM. `package.json` now maps `main` / `module` / `browser` / `types` and an `exports` entry with `types`, `browser`, `import` and `default` conditions; the `exports` field is authored by hand, so the pack config no longer auto-generates it (`exports` is disabled in `vite.config.ts`). Because the package is `"type": "module"`, `main` and `default` point at the ESM build (a `.js` UMD file would be parsed as ESM by Node) and the `browser` condition points at the UMD build for browser bundlers; there is no `require` condition, so CommonJS `require()` either loads the ESM build on Node versions that support `require(esm)` or fails with a clear error - the library touches `document` at module load, so Node was never a supported target.
- **Named exports** - every utility in `src/` is now exported as a named export instead of a default export. Internal modules are consumed with named imports, which lets dependent libraries tree-shake unused helpers reliably. The public entry point (`src/index.ts`) re-exports each module directly (`export { name } from "./path.ts"`), so `import { helper } from "@thednp/shorty"` is unchanged.
- **`version`** - now comes from `src/version.ts`, which reads `package.json`; a direct re-export from `package.json` breaks declaration generation.
- **`src/misc/focusTrap.ts`** - the focus trap keyboard handler now reuses the new `getFocusableElements` utility instead of duplicating the `focusableSelector` query and its filters.
- **Coverage instrumentation comments removed** - the `/* istanbul ignore */` comments are gone from `src/`, so the build no longer emits them into `dist`. Each ignored branch is now covered by a test or removed by a small restructure: browser probes (`supportTouch`, `isFirefox`, `isApple`, `isWebKit`, `supportPassive`) use hoisted lookups and stubbed globals, CSS time getters use an indexed unit lookup, `getOffsetParent` builds its containing block checks from lookup arrays, and `Data`, `Timer`, `normalizeOptions`, the transition/animation end utilities, the focus trap handler and `getNodeName` gained tests for their remaining branches.
- **JSDoc, performance and code style consistency** - source JSDoc now follows a single convention: third person descriptions, `@param` for every parameter, `@returns` for non-void functions and no `@returns` for `void` functions, `@see` after the description. Hot predicates hoist their regular expressions and lookup arrays to module scope, and redundant `|| false` fallbacks and `Map.has()` + `Map.get()` pairs were removed.
- **`keyboardEventKeys`** - the `Scape` key was renamed to `Space`.
- **Documentation** - `README.md` and `wiki/API.md` are synchronized with the source JSDoc, including signatures, parameter names and return types, and `wiki` pages no longer use the legacy "shortie" terminology.

### Fixed

- `focusableSelector` was missing a closing parenthesis.
- The `UIEvent` type no longer references the legacy `StyleMedia` API, which current `lib.dom.d.ts` does not declare and nothing in the library uses. The dangling reference was previously hidden by `skipLibCheck`.
- `setAttributeNS` documented the wrong parameter name (`att` instead of `attribute`).
- `keyboardEventKeys.Scape` and `tabindex` / `keyNumpadEnter` descriptions were corrected.
- The `OriginalEvent` reference now documents the interface instead of a non-existent function.
