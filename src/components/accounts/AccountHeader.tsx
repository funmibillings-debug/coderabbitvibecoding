import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Account } from "@/types";

interface AccountHeaderProps {
  account: Account;
}

export function AccountHeader({ account }: AccountHeaderProps) {
  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" asChild className="gap-2 -ml-2">
        <Link to="/">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold">{account.name}</h1>
        <Badge variant="secondary" className="mt-2">
          {account.product}
        </Badge>
      </div>
    </div>
  );
}
