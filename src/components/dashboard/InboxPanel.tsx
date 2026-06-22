import { useState } from "react";
import { Mail } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/context/AppStore";
import { AccountLink } from "@/components/shared/AccountLink";
import { EmailDraftModal } from "./EmailDraftModal";
import type { InboxEmail } from "@/types";

export function InboxPanel() {
  const { getPriorityEmails, getAccountName } = useAppStore();
  const emails = getPriorityEmails();
  const [selectedEmail, setSelectedEmail] = useState<InboxEmail | null>(null);

  return (
    <>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Mail className="h-4 w-4 text-primary" />
            Priority Inbox
          </CardTitle>
          <CardDescription>
            Top emails needing a response — AI drafts ready (mock Gmail)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {emails.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Inbox zero! No emails need a reply.
            </p>
          ) : (
            <ul className="space-y-2">
              {emails.map((email) => (
                <li key={email.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedEmail(email)}
                    className="w-full text-left p-3 rounded-md border bg-background/50 hover:bg-accent/30 hover:border-primary/30 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm truncate">
                          {email.subject}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {email.from}
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 text-xs">
                        P{email.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                      {email.preview}
                    </p>
                    <div className="mt-2">
                      <AccountLink
                        accountId={email.accountId}
                        name={getAccountName(email.accountId)}
                      />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <EmailDraftModal
        email={selectedEmail}
        onClose={() => setSelectedEmail(null)}
      />
    </>
  );
}
