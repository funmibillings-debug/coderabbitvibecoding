import { Navigate, useParams } from "react-router-dom";
import { AlertCircle, Crown, Target } from "lucide-react";
import { useAppStore } from "@/context/AppStore";
import { AccountHeader } from "@/components/accounts/AccountHeader";
import { AccountHealthCard } from "@/components/shared/AccountHealthMetrics";
import { ContactsList } from "@/components/accounts/ContactsList";
import { WhitespaceMap } from "@/components/accounts/WhitespaceMap";
import { CommunicationHistory } from "@/components/accounts/CommunicationHistory";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

export function AccountDetail() {
  const { accountId } = useParams<{ accountId: string }>();
  const { getAccount, updateAccountNotes } = useAppStore();
  const account = accountId ? getAccount(accountId) : undefined;

  if (!account) {
    return <Navigate to="/" replace />;
  }

  const referralColors = {
    high: "success" as const,
    medium: "warning" as const,
    low: "secondary" as const,
  };

  return (
    <div className="space-y-8">
      <AccountHeader account={account} />

      <Separator />

      <AccountHealthCard account={account} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              Use Case & Product
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">
                Use case
              </p>
              <p className="text-sm">{account.useCase}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">
                Product
              </p>
              <Badge>{account.product}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Crown className="h-4 w-4 text-warning" />
              Champion Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-sm">{account.champion.name}</p>
                <p className="text-xs text-muted-foreground">
                  {account.champion.title}
                </p>
              </div>
              <Badge variant={referralColors[account.champion.referralPotential]}>
                Referral: {account.champion.referralPotential}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {account.champion.notes}
            </p>
          </CardContent>
        </Card>

        <ContactsList contacts={account.contacts} />

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-destructive" />
              Risks & Recent News
            </CardTitle>
          </CardHeader>
          <CardContent>
            {account.risks.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No active risks identified.
              </p>
            ) : (
              <ul className="space-y-2">
                {account.risks.map((risk, i) => (
                  <li
                    key={i}
                    className="text-sm flex gap-2 p-2 rounded-md bg-destructive/5 border border-destructive/10"
                  >
                    <span className="text-destructive shrink-0">•</span>
                    {risk}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <WhitespaceMap opportunities={account.whitespace} />

        <CommunicationHistory threads={account.emailThreads} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Add your notes about this account..."
            value={account.notes ?? ""}
            onChange={(e) => updateAccountNotes(account.id, e.target.value)}
            rows={4}
          />
          <p className="text-xs text-muted-foreground mt-2">
            Notes are saved automatically to localStorage.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
