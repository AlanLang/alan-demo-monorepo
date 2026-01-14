# Demo pnpm Monorepo

A minimal pnpm + TypeScript workspace that produces npm-ready libraries.

## Packages

- `alan-demo-monorepo` – exposes a `demo` helper that reuses package **b** and now ships an additional bundled ESM build located at `dist/esm/demo.js`.
- `@demo/b` – exposes the low-level helpers that package **a** depends on (a small `add` function for demonstration purposes). This package stays in the workspace only; it is bundled into `alan-demo-monorepo` at publish time so consumers do not need to install it separately.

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
pnpm --filter alan-demo-monorepo run build:esm
```

To publish a package, run the usual `pnpm publish --filter alan-demo-monorepo` (or `@demo/b`) after building. Because the package manifests include `"files": ["dist"]` and `alan-demo-monorepo` lists `@demo/b` under `bundledDependencies`, only compiled output (plus the bundled helper package) is shipped, so no additional npm publishes are required.

## Publishing to npm

1. Make sure you are signed in: `pnpm npm login`.
2. Bump the version in `packages/a/package.json` (e.g., with `pnpm version patch --filter alan-demo-monorepo`).
3. Run the prepublish check (this happens automatically via `prepublishOnly`, but you can trigger it manually): `pnpm --filter alan-demo-monorepo run build`.
4. Publish to npm: `pnpm --filter alan-demo-monorepo publish --access public`.

Because the package has `"publishConfig": { "access": "public" }`, scoped publishes default to the correct visibility. Use `--dry-run` first if you want to inspect what would be uploaded without hitting the registry.

## Workspace Layout

- `pnpm-workspace.yaml` – keeps every directory under `packages/` in the workspace.
- `tsconfig.base.json` – shared compiler settings for all packages.
- `packages/a` and `packages/b` – the example libraries, each with their own `tsconfig` files and build scripts. `packages/a/tsup.config.ts` declares how the `demo` helper is bundled as ESM.
