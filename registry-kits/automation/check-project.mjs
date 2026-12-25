import { readFile } from "node:fs/promises"

const required = process.argv.slice(2)
if (required.length === 0) {
  console.error("Usage: node scripts/check-project.mjs <script> [script ...]")
  process.exitCode = 1
} else {
  try {
    const pkg = JSON.parse(await readFile("package.json", "utf8"))
    const missing = required.filter((name) => !pkg.scripts?.[name])
    if (missing.length) {
      console.error(`Missing package scripts: ${missing.join(", ")}`)
      process.exitCode = 1
    } else {
      console.log(`Package scripts found: ${required.join(", ")}`)
    }
  } catch (error) {
    console.error(`Cannot read package.json: ${error.message}`)
    process.exitCode = 1
  }
}
