# Install

## Package managers

```bash
npm install -D @thednp/shorty
```

```bash
pnpm add -D @thednp/shorty
```

```bash
bun add -D @thednp/shorty
```

```bash
vp add -D @thednp/shorty
```

## CDN

The UMD build is served as `dist/index.js` and exposes the `SHORTY` global:

```html
<script src="https://cdn.jsdelivr.net/npm/@thednp/shorty/dist/index.js"></script>
<script>
  const { addClass, on, querySelector } = SHORTY;

  const target = querySelector(".my-element");
  if (target) {
    on(target, "click", () => addClass(target, "is-active"));
  }
</script>
```

The ESM build is served as `dist/index.mjs` and can be imported directly in a module script:

```html
<script type="module">
  import {
    addClass,
    on,
    querySelector,
  } from "https://cdn.jsdelivr.net/npm/@thednp/shorty/dist/index.mjs";

  const target = querySelector(".my-element");
  if (target) {
    on(target, "click", () => addClass(target, "is-active"));
  }
</script>
```

## Development

This repository uses [Vite+](https://viteplus.dev/guide/) (`vp`).

```bash
vp install
vp exec playwright install chromium
vp check
vp test
vp pack
```

See the [agent guide](../AGENTS.md) for the full development workflow and conventions.
