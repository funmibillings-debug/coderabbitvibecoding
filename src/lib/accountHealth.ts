import type { Account } from "@/types";

const ADOPTION_THRESHOLD = 50;
const HEALTH_THRESHOLD = 60;
const ENGAGEMENT_THRESHOLD = 50;

export function isOutreachFlagged(account: Account): boolean {
  const lowHealthEngagement =
    account.healthScore < HEALTH_THRESHOLD &&
    account.engagementScore < ENGAGEMENT_THRESHOLD;

  return lowHealthEngagement || account.adoptionScore < ADOPTION_THRESHOLD;
}

export function getOutreachFlagReasons(account: Account): string[] {
  const reasons: string[] = [];

  if (
    account.healthScore < HEALTH_THRESHOLD &&
    account.engagementScore < ENGAGEMENT_THRESHOLD
  ) {
    reasons.push("Low health & engagement");
  }
  if (account.adoptionScore < ADOPTION_THRESHOLD) {
    reasons.push("Low adoption");
  }

  return reasons;
}
