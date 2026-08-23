export interface DistributionRecord {
  status: "PENDING" | "COMPLETED" | "FAILED";
  distributedAmount?: number;
}

export const distributionData: Record<string, DistributionRecord> = {
  "C001|2026-06": {
    status: "COMPLETED",
    distributedAmount: 9800.00
  },
  "C002|2026-06": {
    status: "PENDING"
  },
  "C003|2026-06": {
    status: "FAILED"
  }
};
