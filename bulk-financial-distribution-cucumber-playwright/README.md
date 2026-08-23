# Bulk Financial Distribution QA — Cucumber + Playwright + POM

Short summary: A small Cucumber + Playwright TypeScript test suite that validates distribution status flows using an embedded mock HTTP server and Page Object Model.

## Prerequisites

- Node.js 18+
- npm
- Python 3.9+
- Git

## Project structure

```text
features/
  distribution_status.feature

src/
  pages/
    DistributionStatusPage.ts
  steps/
    distribution-status.steps.ts
  support/
    hooks.ts
    world.ts

test-data/
  distribution-data.ts

sql/
  clients_without_approved_transaction.sql
  monthly_distribution_totals.sql
  distribution_amount_mismatches.sql
  expected_net_amount_mismatches.sql

scripts/
  validate_distribution.py
```

## Install

```bash
npm install
```

## Run Cucumber regression

```bash
npm test
```

## Run smoke tests

```bash
npm run test:smoke
```

## Run headed

```bash
npm run test:headed
```

## Reports

After execution:

`reports/cucumber-report.html`

## Mocking

The distribution status endpoint is mocked by a lightweight Node `http` server that starts during Cucumber `Before` hooks (listening on `localhost:3000`). The mock server reads deterministic responses from `test-data/distribution-data.ts` and returns JSON payloads for the `/distribution/status` endpoint.

No external API, database or internet connection is required for Task 3.

## Why Page Object Model?

The feature files contain business behaviour rather than selectors or request implementation.

Step definitions translate Gherkin into calls to the Page Object.

The Page Object owns the endpoint and assertions for the distribution status flow.

This separation makes the suite easier to maintain and extend.

## Test scenarios

- Completed distribution
- Pending distribution
- Failed distribution
- Invalid client ID
- Missing period

## Task 1

Put the original assignment files into `data/` without modifying them, then run:

```bash
python scripts/validate_distribution.py
```

## Task 2

Place `distribution_qa.db` in `data/` and execute the SQL files with SQLite or your preferred SQL client.

## Submission

Commit the repository to GitHub with:

- README.md
- SOLUTION.md
- features/
- src/
- test-data/
- sql/
- scripts/
- the original assignment input files, unchanged, if the assessment permits them to be committed

Do not commit generated reports or secrets.
create report

 Start-Process .\reports\cucumber-report.html
