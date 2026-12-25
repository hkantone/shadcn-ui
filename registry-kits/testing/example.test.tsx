import * as React from "react"
import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

test("renders accessible content", () => {
  render(<button type="button">Continue</button>)
  expect(screen.getByRole("button", { name: "Continue" })).toBeVisible()
})
