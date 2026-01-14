# Demo pnpm Monorepo

A minimal pnpm + TypeScript workspace that produces npm-ready libraries.

## Packages

- `@demo/a` – exposes a `demo` helper that reuses package **b** and now ships an additional bundled ESM build located at `dist/esm/demo.js`.
- `@demo/b` – exposes the low-level helpers that package **a** depends on (a small `add` function for demonstration purposes).

Each package emits ready-to-publish `dist` artifacts (`.d.ts` files included). `@demo/a` consumes `@demo/b` through the workspace so you can see how cross-package imports work before publishing.

## Getting Started

```bash
pnpm install        # install dependencies
pnpm build          # run the build inside every package (includes the ESM bundle for @demo/a)
pnpm typecheck      # verify the source without emitting files
pnpm clean          # remove build output from each package
```

To build only the bundled ESM output for `@demo/a`, run:

```bash
pnpm --filter @demo/a run build:esm
```

To publish a package, run the usual `pnpm publish --filter @demo/a` (or `@demo/b`) after building. Because the package manifests include `"files": ["dist"]`, only compiled output (including the bundled ESM directory) is shipped.

## Workspace Layout

- `pnpm-workspace.yaml` – keeps every directory under `packages/` in the workspace.
- `tsconfig.base.json` – shared compiler settings for all packages.
- `packages/a` and `packages/b` – the example libraries, each with their own `tsconfig` files and build scripts. `packages/a/tsup.config.ts` declares how the `demo` helper is bundled as ESM.
