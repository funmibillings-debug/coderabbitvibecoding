import type { Account } from "@/types";

export interface HealthMetricConfig {
  key: string;
  label: string;
  score: number;
  detail?: string;
  invert: boolean;
  badgeLabel: string;
}

export function getAccountHealthMetrics(account: Account): HealthMetricConfig[] {
  return [
    {
      key: "health",
      label: "Health",
      score: account.healthScore,
      invert: false,
      badgeLabel: "H",
    },
    {
      key: "engagement",
      label: "Engagement",
      score: account.engagementScore,
      invert: false,
      badgeLabel: "E",
    },
    {
      key: "adoption",
      label: "Adoption",
      score: account.adoptionScore,
      detail: account.adoptionDetail,
      invert: false,
      badgeLabel: "A",
    },
    {
      key: "support",
      label: "Support Health",
      score: account.supportHealthScore,
      detail: account.supportDetail,
      invert: false,
      badgeLabel: "S",
    },
    {
      key: "renewal",
      label: "Renewal Risk",
      score: account.renewalRiskScore,
      detail: account.renewalDetail,
      invert: true,
      badgeLabel: "R",
    },
  ];
}
