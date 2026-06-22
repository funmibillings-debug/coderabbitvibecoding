import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface HealthBadgeProps {
  score: number;
  label?: string;
  className?: string;
}

function getVariant(
  score: number,
  invert = false,
): "success" | "warning" | "destructive" {
  const normalized = invert ? 100 - score : score;
  if (normalized >= 70) return "success";
  if (normalized >= 50) return "warning";
  return "destructive";
}

export function HealthBadge({
  score,
  label,
  className,
  invert = false,
}: HealthBadgeProps & { invert?: boolean }) {
  return (
    <Badge variant={getVariant(score, invert)} className={cn(className)}>
      {label ? `${label}: ` : ""}
      {score}
    </Badge>
  );
}

export function ScoreBar({
  label,
  score,
  detail,
  className,
  invert = false,
}: {
  label: string;
  score: number;
  detail?: string;
  className?: string;
  invert?: boolean;
}) {
  const normalized = invert ? 100 - score : score;
  const color =
    normalized >= 70
      ? "bg-success"
      : normalized >= 50
        ? "bg-warning"
        : "bg-destructive";

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{score}/100</span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", color)}
          style={{ width: `${score}%` }}
        />
      </div>
      {detail && (
        <p className="text-[11px] text-muted-foreground leading-snug">{detail}</p>
      )}
    </div>
  );
}
