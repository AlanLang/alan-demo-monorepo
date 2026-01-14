# Demo pnpm Monorepo

A minimal pnpm + TypeScript workspace that produces npm-ready libraries.

## Packages

- `@demo/a` – builds on package **b** to create and log timestamped greeting messages.
- `@demo/b` – exposes the low-level greeting formatting helpers.

Each package emits ready-to-publish `dist` artifacts (`.d.ts` files included). `@demo/a` consumes `@demo/b` through the workspace so you can see how cross-package imports work before publishing.

## Getting Started

```bash
pnpm install        # install dependencies
pnpm build          # run the build inside every package
pnpm typecheck      # verify the source without emitting files
pnpm clean          # remove build output from each package
```

To publish a package, run the usual `pnpm publish --filter @demo/a` (or `@demo/b`) after building. Because the package manifests include `"files": ["dist"]`, only compiled output is shipped.

## Workspace Layout

- `pnpm-workspace.yaml` – keeps every directory under `packages/` in the workspace.
- `tsconfig.base.json` – the shared compiler settings plus path aliases for local packages.
- `packages/a` and `packages/b` – the example libraries, each with their own `tsconfig` files and build scripts.
