import { Link } from "react-router-dom";
import { Calendar, Users } from "lucide-react";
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

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function CalendarWidget() {
  const { getTodaysMeetings, getAccountName } = useAppStore();
  const meetings = getTodaysMeetings();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Calendar className="h-4 w-4 text-primary" />
          Today&apos;s Calendar
        </CardTitle>
        <CardDescription>Synced from Google Calendar (mock)</CardDescription>
      </CardHeader>
      <CardContent>
        {meetings.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            No meetings scheduled for today.
          </p>
        ) : (
          <ul className="space-y-3">
            {meetings.map((meeting) => (
              <li
                key={meeting.id}
                className="flex gap-3 p-3 rounded-md border bg-background/50 hover:bg-accent/30 transition-colors"
              >
                <div className="text-sm font-mono text-primary w-16 shrink-0 pt-0.5">
                  {formatTime(meeting.time)}
                </div>
                <div className="flex-1 min-w-0">
                  {meeting.accountId ? (
                    <Link
                      to={`/accounts/${meeting.accountId}`}
                      className="font-medium text-sm hover:text-primary transition-colors"
                    >
                      {meeting.title}
                    </Link>
                  ) : (
                    <p className="font-medium text-sm">{meeting.title}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      {meeting.type}
                    </Badge>
                    {meeting.accountId && (
                      <AccountLink
                        accountId={meeting.accountId}
                        name={getAccountName(meeting.accountId)}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {meeting.attendees.join(", ")}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
