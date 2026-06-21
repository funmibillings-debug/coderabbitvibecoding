import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/context/AppStore";
import { AccountLink } from "@/components/shared/AccountLink";
import type { InboxEmail } from "@/types";

interface EmailDraftModalProps {
  email: InboxEmail | null;
  onClose: () => void;
}

export function EmailDraftModal({ email, onClose }: EmailDraftModalProps) {
  const { updateEmailDraft, sendEmail, getAccountName } = useAppStore();
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (email) setDraft(email.aiDraft);
  }, [email]);

  if (!email) return null;

  const handleSend = () => {
    updateEmailDraft(email.id, draft);
    sendEmail(email.id);
    onClose();
  };

  return (
    <Dialog open={!!email} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{email.subject}</DialogTitle>
          <DialogDescription className="flex items-center gap-2 flex-wrap">
            From: {email.from}
            <AccountLink
              accountId={email.accountId}
              name={getAccountName(email.accountId)}
            />
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">
              Original message
            </p>
            <div className="rounded-md border bg-secondary/30 p-3 text-sm whitespace-pre-wrap max-h-32 overflow-y-auto">
              {email.body}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <p className="text-xs font-medium text-muted-foreground">
                AI-drafted reply
              </p>
              <Badge variant="secondary" className="text-xs">
                Mock AI
              </Badge>
            </div>
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={10}
              className="font-mono text-sm"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSend}>Send reply</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
