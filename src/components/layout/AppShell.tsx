import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  KanbanSquare,
  RotateCcw,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/context/AppStore";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/board", label: "Project Board", icon: KanbanSquare },
];

export function AppShell() {
  const location = useLocation();
  const { resetDemoData } = useAppStore();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-2 font-semibold">
                <Zap className="h-5 w-5 text-primary" />
                <span className="hidden sm:inline">CSM Command Center</span>
                <span className="sm:hidden">CSM</span>
              </Link>
              <nav className="flex items-center gap-1">
                {navItems.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                      location.pathname === to ||
                        (to !== "/" && location.pathname.startsWith(to))
                        ? "bg-primary/15 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetDemoData}
              className="gap-2"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset demo data</span>
              <span className="sm:hidden">Reset</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}
