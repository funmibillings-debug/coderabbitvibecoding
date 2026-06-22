import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Mic,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/context/AppStore";
import { AccountLink } from "@/components/shared/AccountLink";
import type { GongCall } from "@/types";

type GongSection = "at_risk" | "expansion";

interface GongCallItemProps {
  call: GongCall;
  section: GongSection;
  isExpanded: boolean;
  onToggle: () => void;
  onCreateTask: (call: GongCall, milestoneTag: string) => void;
  getAccountName: (id: string) => string;
}

function GongCallItem({
  call,
  section,
  isExpanded,
  onToggle,
  onCreateTask,
  getAccountName,
}: GongCallItemProps) {
  const isAtRisk = section === "at_risk";
  const borderClass = isAtRisk
    ? "border-destructive/20 bg-destructive/5"
    : "border-success/20 bg-success/5";
  const hoverClass = isAtRisk
    ? "hover:bg-destructive/10"
    : "hover:bg-success/10";
  const dividerClass = isAtRisk ? "border-destructive/10" : "border-success/10";
  const bulletClass = isAtRisk ? "text-destructive" : "text-success";

  const signals = isAtRisk ? call.riskSignals : call.expansionSignals;
  const signalLabel = isAtRisk ? "Risk signals" : "Expansion signals";
  const actionLabel = isAtRisk
    ? "Suggested action plan"
    : "Expansion action plan";
  const milestoneTag = isAtRisk ? "Renewal" : "Expansion";

  return (
    <li className={`rounded-md border overflow-hidden ${borderClass}`}>
      <div
        className={`p-3 transition-colors ${hoverClass}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="font-medium text-sm text-left cursor-pointer w-full"
            >
              {call.title}
            </button>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <AccountLink
                accountId={call.accountId}
                name={getAccountName(call.accountId)}
              />
              <Badge
                variant={isAtRisk ? "destructive" : "success"}
                className="text-xs"
              >
                {isAtRisk ? call.sentiment : "expansion opportunity"}
              </Badge>
              <span className="text-xs text-muted-foreground">{call.date}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? "Collapse" : "Expand"} ${call.title}`}
            className="shrink-0 text-muted-foreground cursor-pointer rounded-sm p-0.5 hover:text-foreground"
          >
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className={`px-3 pb-3 space-y-3 border-t pt-3 ${dividerClass}`}>
          {signals.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">
                {signalLabel}
              </p>
              <ul className="space-y-1">
                {signals.map((signal, i) => (
                  <li
                    key={i}
                    className="text-xs text-foreground/90 flex gap-2"
                  >
                    <span className={bulletClass}>•</span>
                    {signal}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">
              {actionLabel}
            </p>
            <pre className="text-xs whitespace-pre-wrap font-sans text-foreground/90 bg-background/50 rounded p-2 border">
              {call.suggestedActionPlan}
            </pre>
          </div>
          {!isAtRisk && call.aeInvolvement && (
            <div className="rounded-md border border-primary/20 bg-primary/5 p-2.5">
              <p className="text-xs font-medium flex items-center gap-1.5 mb-1">
                <Users className="h-3.5 w-3.5 text-primary" />
                AE / Sales involvement
              </p>
              <p className="text-xs text-foreground/90">{call.aeInvolvement}</p>
            </div>
          )}
          <Button
            size="sm"
            variant="outline"
            className="gap-2"
            onClick={() => onCreateTask(call, milestoneTag)}
          >
            <Plus className="h-3.5 w-3.5" />
            Create task on board
          </Button>
        </div>
      )}
    </li>
  );
}

export function GongAlerts() {
  const {
    getAtRiskGongCalls,
    getExpansionGongCalls,
    getAccountName,
    setTaskPrefill,
  } = useAppStore();
  const atRiskCalls = getAtRiskGongCalls();
  const expansionCalls = getExpansionGongCalls();
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCreateTask = (call: GongCall, milestoneTag: string) => {
    const prefix =
      milestoneTag === "Expansion" ? "Gong expansion" : "Gong follow-up";
    setTaskPrefill({
      title: `[${prefix}] ${call.title}`,
      accountId: call.accountId,
      milestoneTag,
    });
    navigate("/board");
  };

  const toggleExpanded = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  const hasAnyCalls = atRiskCalls.length > 0 || expansionCalls.length > 0;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Mic className="h-4 w-4 text-primary" />
          Gong Call Insights
        </CardTitle>
        <CardDescription>
          At-risk calls and expansion opportunities (mock Gong)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!hasAnyCalls ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            No Gong calls requiring action.
          </p>
        ) : (
          <>
            {atRiskCalls.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-destructive flex items-center gap-1.5 mb-2">
                  <Mic className="h-3.5 w-3.5" />
                  At-risk calls ({atRiskCalls.length})
                </p>
                <ul className="space-y-2">
                  {atRiskCalls.map((call) => (
                    <GongCallItem
                      key={call.id}
                      call={call}
                      section="at_risk"
                      isExpanded={expandedId === call.id}
                      onToggle={() => toggleExpanded(call.id)}
                      onCreateTask={handleCreateTask}
                      getAccountName={getAccountName}
                    />
                  ))}
                </ul>
              </div>
            )}

            {atRiskCalls.length > 0 && expansionCalls.length > 0 && (
              <Separator />
            )}

            {expansionCalls.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-success flex items-center gap-1.5 mb-2">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Expansion opportunities ({expansionCalls.length})
                </p>
                <ul className="space-y-2">
                  {expansionCalls.map((call) => (
                    <GongCallItem
                      key={call.id}
                      call={call}
                      section="expansion"
                      isExpanded={expandedId === call.id}
                      onToggle={() => toggleExpanded(call.id)}
                      onCreateTask={handleCreateTask}
                      getAccountName={getAccountName}
                    />
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
