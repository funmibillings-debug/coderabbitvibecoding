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

/** One-line context for outreach cards; avoids empty/undefined when risks are missing. */
export function getOutreachSummary(account: Account): string | undefined {
  if (account.risks.length > 0) {
    return account.risks[0];
  }
  if (account.adoptionScore < ADOPTION_THRESHOLD && account.adoptionDetail) {
    return account.adoptionDetail;
  }
  return undefined;
}
