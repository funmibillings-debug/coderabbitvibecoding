import { CalendarWidget } from "@/components/dashboard/CalendarWidget";
import { InboxPanel } from "@/components/dashboard/InboxPanel";
import { OutreachQueue } from "@/components/dashboard/OutreachQueue";
import { GongAlerts } from "@/components/dashboard/GongAlerts";

export function Dashboard() {
  const today = new Date().toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Day at a Glance</h1>
        <p className="text-muted-foreground text-sm mt-1">{today}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CalendarWidget />
        <InboxPanel />
        <OutreachQueue />
        <GongAlerts />
      </div>
    </div>
  );
}
