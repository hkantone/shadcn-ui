import { start } from "workflow/api"

import { reviewWithAi } from "./ai-review"

/** Call from an authenticated server-side entry point. */
export async function startAiReview(input: string) {
  if (!input.trim() || input.length > 20_000) {
    throw new Error(
      "Review input must contain between 1 and 20,000 characters."
    )
  }

  const run = await start(reviewWithAi, [input])
  return run.runId
}
