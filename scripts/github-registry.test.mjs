import assert from "node:assert/strict"
import { execFileSync, spawnSync } from "node:child_process"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { after, before, test } from "node:test"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const cli = path.join(root, "packages/shadcn/dist/index.js")
let temporary
let output

before(async () => {
  temporary = await mkdtemp(path.join(os.tmpdir(), "github-registry-test-"))
  output = path.join(temporary, "registry")
  execFileSync(
    process.execPath,
    [cli, "build", "registry.json", "-o", output],
    {
      cwd: root,
      stdio: "pipe",
    }
  )
})

after(async () => {
  if (temporary) await rm(temporary, { recursive: true, force: true })
})

test("the CLI builds every item with its source files and declared targets", async () => {
  const manifest = JSON.parse(await readFile(path.join(root, "registry.json")))
  for (const item of manifest.items) {
    const built = JSON.parse(
      await readFile(path.join(output, `${item.name}.json`))
    )
    assert.equal(built.name, item.name)
    assert.equal(built.files.length, item.files.length)
    for (const [index, source] of item.files.entries()) {
      assert.equal(
        built.files[index].content,
        await readFile(path.join(root, source.path), "utf8")
      )
      assert.equal(built.files[index].target, source.target)
    }
  }
})

test("a universal item installs into a fresh project and its script works", async () => {
  const project = path.join(temporary, "project")
  await mkdir(project)
  await writeFile(
    path.join(project, "package.json"),
    JSON.stringify({ name: "consumer", scripts: { test: "node --test" } })
  )

  execFileSync(
    process.execPath,
    [
      cli,
      "add",
      path.join(output, "project-checks.json"),
      "--cwd",
      project,
      "--yes",
    ],
    { cwd: root, stdio: "pipe" }
  )
  const script = path.join(project, "scripts/check-project.mjs")
  const success = spawnSync(process.execPath, [script, "test"], {
    cwd: project,
  })
  const failure = spawnSync(process.execPath, [script, "missing"], {
    cwd: project,
  })
  assert.equal(success.status, 0, success.stderr.toString())
  assert.equal(failure.status, 1)
  assert.match(failure.stderr.toString(), /missing/)
})

test("agent and MCP kits install their complete files at the requested paths", async () => {
  const project = path.join(temporary, "agent-project")
  await mkdir(project)
  await writeFile(
    path.join(project, "package.json"),
    '{"name":"agent-project"}'
  )

  for (const name of [
    "migration-toolkit",
    "github-registry-skill",
    "shadcn-mcp",
  ]) {
    execFileSync(
      process.execPath,
      [
        cli,
        "add",
        path.join(output, `${name}.json`),
        "--cwd",
        project,
        "--yes",
      ],
      { cwd: root, stdio: "pipe" }
    )
  }

  const mcp = JSON.parse(await readFile(path.join(project, ".vscode/mcp.json")))
  assert.deepEqual(mcp.servers.shadcn.args, ["shadcn@latest", "mcp"])
  const skill = await readFile(
    path.join(project, ".agents/skills/github-registry/SKILL.md"),
    "utf8"
  )
  assert.match(skill, /hkantone\/shadcn-ui/)
  const reference = await readFile(
    path.join(
      project,
      ".agents/skills/migrate-radix-to-base/consumer-props.md"
    ),
    "utf8"
  )
  assert.ok(reference.length > 0)
})

test("a component previews at the consumer's UI alias without writing files", async () => {
  const project = path.join(temporary, "ui-project")
  await mkdir(path.join(project, "app"), { recursive: true })
  await writeFile(
    path.join(project, "components.json"),
    await readFile(
      path.join(root, "packages/tests/fixtures/next-app-init/components.json")
    )
  )
  await writeFile(
    path.join(project, "package.json"),
    JSON.stringify({
      name: "ui-project",
      dependencies: { next: "^15", react: "^19", "react-dom": "^19" },
    })
  )
  await writeFile(
    path.join(project, "tsconfig.json"),
    JSON.stringify({ compilerOptions: { paths: { "@/*": ["./*"] } } })
  )
  await writeFile(path.join(project, "app/globals.css"), "")

  const result = spawnSync(
    process.execPath,
    [
      cli,
      "add",
      path.join(output, "button.json"),
      "--cwd",
      project,
      "--dry-run",
    ],
    { cwd: root, encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }
  )
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout + result.stderr, /components\/ui\/button\.tsx/)
  await assert.rejects(readFile(path.join(project, "components/ui/button.tsx")))
})
