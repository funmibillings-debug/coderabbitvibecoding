import { AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/context/AppStore";
import { getOutreachFlagReasons, getOutreachSummary } from "@/lib/accountHealth";
import { AccountLink } from "@/components/shared/AccountLink";
import {
  HealthMetricBadges,
  HealthMetricBars,
} from "@/components/shared/AccountHealthMetrics";

export function OutreachQueue() {
  const { getOutreachAccounts } = useAppStore();
  const accounts = getOutreachAccounts();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <AlertTriangle className="h-4 w-4 text-warning" />
          Outreach Queue
        </CardTitle>
        <CardDescription>
          Flagged when health &amp; engagement are low, or adoption &lt; 50
        </CardDescription>
      </CardHeader>
      <CardContent>
        {accounts.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            No accounts currently flagged for outreach.
          </p>
        ) : (
          <ul className="space-y-3">
            {accounts.map((account) => {
              const flagReasons = getOutreachFlagReasons(account);
              const summary = getOutreachSummary(account);
              return (
                <li
                  key={account.id}
                  className="p-3 rounded-md border border-warning/20 bg-warning/5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <AccountLink accountId={account.id} name={account.name} />
                    <div className="flex flex-wrap gap-1 justify-end">
                      {flagReasons.map((reason) => (
                        <Badge
                          key={reason}
                          variant="outline"
                          className="text-[10px] border-warning/40"
                        >
                          {reason}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {summary && (
                    <p className="text-xs text-muted-foreground mt-2">
                      {summary}
                    </p>
                  )}
                  <div className="mt-3">
                    <HealthMetricBars account={account} />
                  </div>
                  <HealthMetricBadges account={account} compact className="mt-3" />
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
