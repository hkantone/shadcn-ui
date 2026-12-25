# Repository instructions

## Structure

- This is a pnpm/Turborepo monorepo. Use the pnpm version pinned in
  `package.json`; `.nvmrc` specifies Node. Bun is also required by the registry
  build and some CI checks.
- `apps/v4` is the Next.js documentation site and component registry. Follow
  its existing [AGENTS.md](apps/v4/AGENTS.md), including its Next.js guidance.
- `packages/shadcn` contains the CLI; `packages/registry` contains registry
  resolution, schemas, updaters, and transformers used by the CLI.
  `packages/react` and `packages/helpers` are separately tested packages;
  `packages/tests` contains integration tests and fixtures.

## Registry and components

- Edit authored registry sources under `apps/v4/registry/bases/base`,
  `apps/v4/registry/bases/radix`, or the legacy `new-york-v4` registry as
  appropriate. Keep shared base and radix surfaces in sync, and update relevant
  documentation and examples. Do not hand-edit generated registry output.
- For targeted builds and source/output details, read
  [the registry README](apps/v4/registry/README.md). Run the full
  `pnpm registry:build` from the root before committing component or registry
  changes; it also runs repository-wide lint fixes and formatting.
- Registry styles are not checked in. On a fresh checkout, run
  `pnpm --filter=v4 registry:build --style all` before starting the website or
  typechecking it. Run the website with `pnpm --filter=v4 dev` on port 4000.
- Changes to `@shadcn/registry` source require a changeset for that package:
  run `pnpm changeset` and select `@shadcn/registry`.

## Validation

- Add or update Vitest tests for behavior changes, using nearby tests and
  fixtures. Run focused tests with `pnpm --filter=<package> test`; package names
  include `shadcn`, `@shadcn/registry`, `@shadcn/react`, and `@shadcn/helpers`.
- CI runs `pnpm lint`, `pnpm format:check`, and `pnpm typecheck`. For the full
  typecheck, CI builds packages and registry styles first with
  `pnpm build:packages` and `pnpm --filter=v4 registry:build --style all`.
- The root `pnpm test` builds the registry, starts the v4 server, and runs the
  workspace tests; it is broader than an isolated package test. CI also runs
  the React and helpers package tests separately.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contribution workflow.
