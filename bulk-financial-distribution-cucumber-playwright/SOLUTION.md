# Solution — Bulk Financial Distribution Validation & QA

## 1. Approach

I use three complementary layers:

- Python/Excel-style reconciliation for Task 1
- SQLite SQL investigation for Task 2
- Cucumber + Playwright + TypeScript + Page Object Model for Task 3

The automation follows:

`Feature -> Step Definition -> Page Object -> Playwright APIRequestContext -> Mocked Service`

This keeps business-readable scenarios separate from implementation details.

## 2. Task 1 findings

The supplied sample contains five discrepancy events:

| Type | Client |
|---|---|
| Rounding/calculation error | C002 |
| Missing distribution | C005 |
| Duplicate distribution | C007 |
| Calculation error | C011 |
| Orphan/unexpected distribution | C013 |

C002 differs by exactly $0.01, so it is flagged because the requirement is cent-level accuracy.

C011 has an expected net of -196.00 but the output is 0.00. Unless negative distributions are explicitly capped by a business rule, this is a calculation/business-rule defect.

For thousands of records, the same reconciliation should be implemented using indexed SQL joins/staging tables, DECIMAL arithmetic, deterministic discrepancy classifications and an exception report.

## 3. Task 2 SQL

The `sql/` directory contains queries for:

- distributions without approved transactions
- monthly totals
- mismatches over $0.01
- mismatches against calculated expected net amount

The expected-net query is useful because it validates the actual business calculation:

`source_amount * (1 - fee_pct / 100)`

with cent-level rounding.

## 4. Root cause analysis

The log shows:

- C0453 failed.
- The failure occurred in `FeeCalculator.applyFee(FeeCalculator.java:87)`.
- The exception was `ArithmeticException: / by zero`.
- Immediately afterwards the batch reports `fee_pct=NULL` for C0453.
- The batch continued with 4,811 successes and one failure.

The likely root cause is inadequate validation/handling of an invalid NULL fee value before fee calculation.

I would not claim that NULL itself directly produces a Java division-by-zero without inspecting line 87. The evidence supports the conclusion that invalid fee data reaches the calculator and is not safely handled.

Business impact: C0453's distribution is skipped, creating a direct risk of an incorrect or missing client payment.

## 5. Task 3 regression strategy

Because the release is two days away, I prioritize:

1. Completed distribution and amount
2. Pending distribution
3. Failed distribution
4. Invalid client
5. Missing period
6. Known financial calculation/rounding defects
7. Duplicate/missing distribution reconciliation

I would defer exhaustive performance testing, full browser compatibility and external payment-provider integration testing if those areas are unchanged, accepting the residual risk to focus the limited window on financial correctness.

## 6. Automation design

### Feature
Business-readable scenarios are in:

`features/distribution_status.feature`

### Step definitions
Glue code is in:

`src/steps/distribution-status.steps.ts`

### Page Object
The distribution status interaction is encapsulated in:

`src/pages/DistributionStatusPage.ts`

### World
Cucumber scenario state is managed in:

`src/support/world.ts`

### Hooks
Playwright request context and route mocking are configured in:

`src/support/hooks.ts`

### Mock data
Controlled test responses are in:

`test-data/distribution-data.ts`

No external API is used.

## 7. AI usage

AI was used as an accelerator for initial scaffolding, SQL structure and test-case organization. All generated output was reviewed against the supplied requirements, calculations were manually verified, and the automation assertions were checked to ensure they validate business outcomes rather than implementation details.
