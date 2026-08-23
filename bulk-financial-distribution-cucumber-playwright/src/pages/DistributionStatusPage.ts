import { APIRequestContext, APIResponse, expect } from "@playwright/test";

export class DistributionStatusPage {
  // point to the local mock server started in hooks.ts (port 3000)
  private readonly endpoint = "http://localhost:3000/distribution/status";

  constructor(private readonly request: APIRequestContext) {}

  async checkStatus(clientId: string, period: string): Promise<APIResponse> {
    return this.request.get(this.endpoint, {
      params: {
        clientId,
        period
      }
    });
  }

  async assertResponseStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    expect(response.status()).toBe(expectedStatus);
  }

  async assertDistributionStatus(
    response: APIResponse,
    expectedStatus: "PENDING" | "COMPLETED" | "FAILED"
  ): Promise<void> {
    const body = await response.json();
    expect(body.status).toBe(expectedStatus);
  }

  async assertDistributedAmount(
    response: APIResponse,
    expectedAmount: number
  ): Promise<void> {
    const body = await response.json();
    expect(body.distributedAmount).toBe(expectedAmount);
  }

  async assertErrorMessage(
    response: APIResponse,
    expectedMessage: string
  ): Promise<void> {
    const body = await response.json();
    expect(body.error).toBe(expectedMessage);
  }
}
