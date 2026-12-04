# shorty wiki

Welcome to the **shorty** wiki. **shorty** (`@thednp/shorty`) is a small TypeScript library of short, tree-shakeable helpers for common browser and DOM APIs.

## Contents

- [Install](./INSTALL.md) — package managers, CDN usage, and local development
- [API](./API.md) — reference for the public utility functions
- [Main README](../README.md) — project overview, examples, and the complete export list
- [Agent guide](../AGENTS.md) — development workflow and conventions

## Quick start

```bash
pnpm install -D @thednp/shorty
```

```ts
import { addClass, on, querySelector } from "@thednp/shorty";

const target = querySelector(".my-element");

if (target) {
  on(target, "click", () => addClass(target, "is-active"));
}
```

See the [API reference](./API.md) for the full list of utilities and their signatures.
