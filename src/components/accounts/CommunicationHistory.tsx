import { MessageSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { EmailThread } from "@/types";

interface CommunicationHistoryProps {
  threads: EmailThread[];
}

export function CommunicationHistory({ threads }: CommunicationHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary" />
          Communication History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {threads.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No email threads linked to this account.
          </p>
        ) : (
          <ul className="space-y-2">
            {threads.map((thread) => (
              <li
                key={thread.id}
                className="p-3 rounded-md border bg-background/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-sm">{thread.subject}</p>
                  <Badge
                    variant={
                      thread.direction === "inbound" ? "secondary" : "outline"
                    }
                    className="text-xs shrink-0"
                  >
                    {thread.direction}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{thread.date}</p>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                  {thread.preview}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
