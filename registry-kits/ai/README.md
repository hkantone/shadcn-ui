# Durable AI review workflow

This example runs a tool-free AI review as a durable Workflow SDK step. It does
not expose an HTTP endpoint or grant the model filesystem or deployment access.
The caller supplies text and receives the model's review.

1. Configure the framework integration for Workflow SDK. For Next.js, wrap the
   existing config with `withWorkflow` from `workflow/next`; if using middleware
   or a proxy, exclude `/.well-known/workflow/` from its matcher. See the
   [Workflow SDK guide](https://workflow-sdk.dev/docs/getting-started/next).
2. Configure AI Gateway credentials in the server environment (for example,
   `AI_GATEWAY_API_KEY`) and choose an available model in `ai-review.ts`.
   Never commit credentials or send confidential input without authorization.
3. From an authenticated server-side entry point, call `startAiReview(text)`
   from `workflows/start-ai-review.ts`. It limits input and returns a run ID;
   the entry point must enforce authentication and authorization. Do not invoke
   the workflow directly from the browser.
4. Run the application and inspect runs with `npx workflow web`. Steps can be
   retried, so any future external side effects must be idempotent.

Review outputs before using them to modify code or perform external actions.
The SDK requires deployment-specific durable storage and queue configuration;
consult its deployment guide before production use.
