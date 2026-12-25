---
name: github-registry
description: Discover, inspect, and install reusable items from the hkantone/shadcn-ui GitHub registry. Use when selecting registry components, project kits, or AI workflows from this repository.
---

# GitHub registry

Use the project's package manager and its installed shadcn CLI when available.
The source registry is `hkantone/shadcn-ui`; it does not require a registry
server. Use a branch, tag, or commit SHA after `#` when the user requests a
specific revision. References are not inherited by registry dependencies.

1. List or search with `npx shadcn@latest list hkantone/shadcn-ui` or
   `npx shadcn@latest search hkantone/shadcn-ui -q <query>`. The shadcn MCP
   server can also search this GitHub registry when given its address explicitly.
2. Inspect an item with `npx shadcn@latest view hkantone/shadcn-ui/<item>`.
   Review its files, targets, dependencies, and setup notes before installation.
3. In an initialized shadcn project, use
   `npx shadcn@latest add hkantone/shadcn-ui/<item> --dry-run` to preview,
   then install the selected item. Without `components.json`, inspect the item
   with `view`; a dry run may prompt for initialization even for universal
   file items. Preserve existing configuration and inspect proposed overwrites.
4. Follow the item's setup notes and run relevant project checks. An item with
   Workflow SDK directives needs the framework integration; copying the file
   alone does not enable durable execution.

For UI work, follow the project's existing component, accessibility, and design
token conventions. For migrations, establish a baseline and use the
`migrate-radix-to-base` skill or the CLI migration appropriate to the request.
