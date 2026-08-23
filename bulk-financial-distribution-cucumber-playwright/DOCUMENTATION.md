# Framework Documentation

Short summary
 - This repository is a Cucumber + Playwright + TypeScript test suite that validates the "distribution status" flow. It uses a Page Object Model (POM) and an embedded Node mock HTTP server (started in Cucumber `Before` hooks) to simulate the distribution status API.

Project layout
 - `features/` — Gherkin feature files describing behaviours.
 - `src/pages/` — Page Objects encapsulating HTTP calls and assertions (`DistributionStatusPage`).
 - `src/steps/` — Cucumber step definitions translating Gherkin to page calls.
 - `src/support/` — Cucumber hooks and world constructor. The `Before` hook starts the mock server and creates the Playwright `APIRequestContext` used by the Page Object.
 - `test-data/` — Static test data used by the mock server to return deterministic responses.

Mocking approach
 - The suite starts a lightweight Node `http` server on `localhost:3000` during the `Before` hook.
 - The server responds to `GET /distribution/status?clientId=...&period=...` using entries from `test-data/distribution-data.ts`.
 - This avoids external network calls and makes the suite deterministic and fast.

How tests map to data
 - `test-data/distribution-data.ts` uses keys of the form `"<clientId>|<period>"` and returns an object `{ status, distributedAmount? }`.
 - Feature scenarios reference client IDs and periods which the mock server looks up in `distributionData`.

Running the suite
 - Install dependencies: `npm install`
 - Run all tests: `npm test`
 - Run smoke tests: `npm run test:smoke`
 - Run headed: `npm run test:headed`

Where to find useful code
 - Background/server startup: `src/support/hooks.ts`
 - World and runtime objects: `src/support/world.ts`
 - Page Object and assertions: `src/pages/DistributionStatusPage.ts`
 - Step definitions: `src/steps/distribution-status.steps.ts`
 - Mock data: `test-data/distribution-data.ts`

Guidance for contributors
 - Keep business behaviour in Gherkin files and move HTTP / assertion logic into the Page Object.
 - Add new test data entries to `test-data/distribution-data.ts` when adding scenarios.
 - If you need more realistic network simulation, consider replacing the simple `http` server with a lightweight mocking library, or use Playwright `page.route()` for UI-driven requests.

Contact
 - For questions about this assessment solution, see `SOLUTION.md`.
