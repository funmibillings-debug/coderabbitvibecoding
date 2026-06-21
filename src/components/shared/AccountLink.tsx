import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface AccountLinkProps {
  accountId: string;
  name: string;
  className?: string;
}

export function AccountLink({ accountId, name, className }: AccountLinkProps) {
  return (
    <Link
      to={`/accounts/${accountId}`}
      className={cn(
        "text-primary hover:underline font-medium text-sm",
        className,
      )}
    >
      {name}
    </Link>
  );
}
