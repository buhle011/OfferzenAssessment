# Manual Test Script

This document describes manual steps to validate the distribution status flows and to run the automated suite locally.

Prerequisites
 - Node.js 18+ and npm
 - (Optional) Python 3.9+ if using the `scripts/validate_distribution.py` helper

Run automated tests
1. Install dependencies:

```bash
npm install
```

2. Run the test suite:

```bash
npm test
```

Manual API checks (quick)
 - The mock server runs on `http://localhost:3000` when tests run via Cucumber (`Before` hook).
 - To manually query the endpoint (outside the test runner) use `curl` or your browser:

```bash
curl "http://localhost:3000/distribution/status?clientId=C001&period=2026-06"
```

Expected responses (based on `test-data/distribution-data.ts`):
 - `C001|2026-06` => 200, { status: "COMPLETED", distributedAmount: 9800.00 }
 - `C002|2026-06` => 200, { status: "PENDING" }
 - `C003|2026-06` => 200, { status: "FAILED" }
 - Unknown clientId => 404, { error: "Distribution not found" }
 - Missing query params => 400, { error: "clientId and period are required" }

Manual test checklist
 - [ ] Start the mock server via the test runner and confirm it listens on port 3000.
 - [ ] Send the `curl` requests above and verify responses match expected payloads.
 - [ ] Run `npm test` and ensure all Cucumber scenarios pass.

Notes
 - The embedded server is ephemeral and only started during test runs. To run manual checks you can either run the tests (so server starts) or extract the mock server code into a small standalone `node` script to run independently.
