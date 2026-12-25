import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./test/registry-setup.ts"],
    include: ["test/**/*.test.{ts,tsx}"],
  },
})
