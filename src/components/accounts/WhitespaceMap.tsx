import { TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { WhitespaceOpportunity } from "@/types";

interface WhitespaceMapProps {
  opportunities: WhitespaceOpportunity[];
}

export function WhitespaceMap({ opportunities }: WhitespaceMapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-success" />
          White-Space Mapping
        </CardTitle>
      </CardHeader>
      <CardContent>
        {opportunities.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No expansion opportunities identified yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {opportunities.map((opp) => (
              <li
                key={opp.id}
                className="p-3 rounded-md border bg-success/5 border-success/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-sm">{opp.team}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {opp.productArea}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-success shrink-0">
                    {opp.estimatedValue}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{opp.notes}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
