import { Activity } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HealthBadge, ScoreBar } from "@/components/shared/HealthBadge";
import { getAccountHealthMetrics } from "@/lib/accountHealthMetrics";
import type { Account } from "@/types";
import { cn } from "@/lib/utils";

interface HealthMetricBarsProps {
  account: Account;
  className?: string;
  layout?: "stack" | "grid";
}

export function HealthMetricBars({
  account,
  className,
  layout = "stack",
}: HealthMetricBarsProps) {
  const metrics = getAccountHealthMetrics(account);

  return (
    <div
      className={cn(
        layout === "grid"
          ? "grid sm:grid-cols-2 gap-x-6 gap-y-4"
          : "space-y-2",
        className,
      )}
    >
      {metrics.map((metric) => (
        <ScoreBar
          key={metric.key}
          label={metric.label}
          score={metric.score}
          detail={metric.detail}
          invert={metric.invert}
        />
      ))}
    </div>
  );
}

interface HealthMetricBadgesProps {
  account: Account;
  compact?: boolean;
  className?: string;
}

export function HealthMetricBadges({
  account,
  compact = false,
  className,
}: HealthMetricBadgesProps) {
  const metrics = getAccountHealthMetrics(account);

  return (
    <div className={cn("flex flex-wrap gap-1", className)}>
      {metrics.map((metric) => (
        <HealthBadge
          key={metric.key}
          score={metric.score}
          label={compact ? metric.badgeLabel : metric.label}
          invert={metric.invert}
        />
      ))}
    </div>
  );
}

interface AccountHealthCardProps {
  account: Account;
}

/** Full health breakdown for the Account Detail page — matches other section cards. */
export function AccountHealthCard({ account }: AccountHealthCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Customer Health
        </CardTitle>
        <HealthMetricBadges account={account} className="pt-1" />
      </CardHeader>
      <CardContent>
        <HealthMetricBars account={account} layout="grid" />
      </CardContent>
    </Card>
  );
}
