# Migration toolkit

For supported CLI codemods, run `npx shadcn@latest migrate --list` and choose
the migration that matches the requested change. For Radix UI to Base UI,
use the accompanying `migrate-radix-to-base` agent skill; it includes the
component mappings and preserves customized wrappers.

Before migrating, record the current test and build results and review the
working tree. Migrate incrementally, inspect the diff, and run the relevant
checks after each batch. The CLI's `migrate radix` is a different migration
(to the consolidated `radix-ui` package), not Radix-to-Base.
