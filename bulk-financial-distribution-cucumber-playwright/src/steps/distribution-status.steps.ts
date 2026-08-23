import { When, Then, Given } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";
import { expect } from "@playwright/test";

// Background step: ensure the mock service is available and the Page Object is constructed.
// The mock server is started in `Before()` hooks and mapped to `DistributionStatusPage`.
Given("the distribution status service is mocked locally", async function(this: CustomWorld) {
  expect(this.distributionStatusPage).toBeDefined();
});

// Action step: call the Page Object to request the distribution status for a client/period.
// The Page Object issues an HTTP GET to the mocked `/distribution/status` endpoint.
When(
  "I check the distribution status for client {string} and period {string}",
  async function(this: CustomWorld, clientId: string, period: string) {
    this.response = await this.distributionStatusPage!.checkStatus(clientId, period);
  }
);

// Assertion: verify the HTTP response status code matches the expected value.
Then(
  "the response status should be {int}",
  async function(this: CustomWorld, expectedStatus: number) {
    await this.distributionStatusPage!.assertResponseStatus(
      this.response!,
      expectedStatus
    );
  }
);

// Assertion: verify the `status` field inside the JSON payload.
Then(
  'the distribution status should be {string}',
  async function(this: CustomWorld, expectedStatus: "PENDING" | "COMPLETED" | "FAILED") {
    await this.distributionStatusPage!.assertDistributionStatus(
      this.response!,
      expectedStatus
    );
  }
);

// Assertion: verify the numeric `distributedAmount` value when present.
Then(
  "the distributed amount should be {float}",
  async function(this: CustomWorld, expectedAmount: number) {
    await this.distributionStatusPage!.assertDistributedAmount(
      this.response!,
      expectedAmount
    );
  }
);

// Assertion: verify the error message returned by the mock service for negative flows.
Then(
  "the error message should be {string}",
  async function(this: CustomWorld, expectedMessage: string) {
    await this.distributionStatusPage!.assertErrorMessage(
      this.response!,
      expectedMessage
    );
  }
);
