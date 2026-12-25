# GitHub registry

The root [registry.json](./registry.json) makes this repository a shadcn source
registry. The CLI reads the manifest and files from a single GitHub revision;
no registry server is required. The existing shadcn documentation site and CLI
remain unchanged.

Once these changes are committed and pushed, use a shadcn CLI version that
supports GitHub registries:

```bash
npx shadcn@latest list hkantone/shadcn-ui
npx shadcn@latest search hkantone/shadcn-ui -q ai
npx shadcn@latest view hkantone/shadcn-ui/durable-ai-review
npx shadcn@latest add hkantone/shadcn-ui/durable-ai-review --dry-run
npx shadcn@latest add hkantone/shadcn-ui/durable-ai-review
```

Use `#<tag-or-commit>` after an item or registry address to select a revision;
prefer a full commit SHA for reproducibility. GitHub addresses require a CLI
release with GitHub source support. Until one is published, build this checkout
with `pnpm shadcn:build` and use `node packages/shadcn/dist/index.js` in place
of `npx shadcn@latest`.

The dry-run example assumes an initialized shadcn project. Without
`components.json`, inspect the item with `view`: the CLI may prompt to
initialize even when previewing a universal file item.

## Catalog

| Area                       | Items                                                               |
| -------------------------- | ------------------------------------------------------------------- |
| UI                         | `button`, `badge`, `card`                                           |
| Helpers                    | `use-mobile`, `cn`                                                  |
| Design system              | `design-tokens`                                                     |
| AI and workflows           | `durable-ai-review`, `github-registry-skill`                        |
| Conventions and migrations | `project-conventions`, `migration-toolkit`                          |
| Testing and automation     | `react-test-setup`, `project-checks`, `github-ci`, `github-release` |
| MCP                        | `shadcn-mcp`                                                        |

UI items reuse the authored New York v4 components and expect a React project
with the matching Tailwind/shadcn theme. `design-tokens` installs a separate,
opt-in stylesheet; import it explicitly. Read each item's description and
installation notes. Some items write configuration files that may already exist;
preview and merge changes into existing configuration instead of overwriting it
blindly. The CI kit assumes pnpm and `lint`, `typecheck`, and `test` scripts;
it also requires a committed pnpm lockfile and a `packageManager` field in
`package.json` for pnpm setup. Adapt it to your project. The release kit
creates a GitHub release for an existing tag only; it does not publish an npm
package.

## AI integration

Install `github-registry-skill` for Agent Skills-compatible clients. Its
`SKILL.md` describes how to discover and review items. For additional optional
React and UI guidance, install the independently maintained
[Vercel agent skills](https://github.com/vercel-labs/agent-skills); they are not
bundled or installed automatically.

`durable-ai-review` uses Vercel's [Workflow SDK](https://github.com/vercel/workflow)
and AI SDK. Its workflow and step directives require the framework integration
and server-side credentials described in the installed guide. It is an example
feature, not an autonomous agent or a preconfigured production service.

The `shadcn-mcp` item supplies a VS Code MCP configuration. Start the server
from the consumer project and pass `hkantone/shadcn-ui` explicitly as a
registry to its list/search tools. Other clients can use
`npx shadcn@latest mcp init --client <client>`; see the
[MCP guide](./apps/v4/content/docs/registry/mcp.mdx). Search and installation
require a CLI/MCP version that supports GitHub source registries.

## Authoring and validation

Add source files and describe their install targets, dependencies, and useful
descriptions in [registry.json](./registry.json). Keep bundled items
self-contained, and avoid committing secrets. Registry dependencies on other
GitHub items must use full `owner/repo/item` addresses; refs are not inherited.

```bash
pnpm install --frozen-lockfile
pnpm shadcn:build
pnpm registry:source:validate
pnpm registry:source:test
pnpm registry:source:build
```

The final command produces optional static item JSON under
`.tmp/github-registry`. CI validates the source and uploads the static output
as an artifact; it does not deploy GitHub Pages or publish a release. The source
registry itself becomes accessible through GitHub after the changes are pushed.
See the existing [GitHub registry documentation](./apps/v4/content/docs/registry/github.mdx)
for authentication, limitations, and additional address formats.
