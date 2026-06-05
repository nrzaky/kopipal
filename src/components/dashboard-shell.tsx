import { Link, useRouterState, Outlet } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Coffee, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/mock-store";

export type NavItem = { to: string; label: string; icon: ReactNode };

export function DashboardShell({
  navItems,
  roleLabel,
  userName,
}: {
  navItems: NavItem[];
  roleLabel: string;
  userName: string;
}) {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const unread = useStore((s) => s.notifications.filter((n) => !n.read).length);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground">
        <div className="px-6 py-6 flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-sidebar-primary text-sidebar-primary-foreground grid place-items-center">
            <Coffee className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold tracking-tight leading-none">Invopal POS</p>
            <p className="text-[11px] uppercase tracking-wider text-sidebar-foreground/60 mt-1">{roleLabel}</p>
          </div>
        </div>
        <nav className="px-3 flex-1 flex flex-col gap-1">
          {navItems.map((it) => {
            const active = pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
            return (
              <Link
                key={it.to}
                to={it.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                )}
              >
                <span className="h-4 w-4">{it.icon}</span>
                <span>{it.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="m-3 p-3 rounded-xl bg-sidebar-accent/50 flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-sidebar-primary text-sidebar-primary-foreground grid place-items-center font-semibold">
            {userName.split(" ").map((p) => p[0]).slice(0, 2).join("")}
          </div>
          <div className="text-sm">
            <p className="font-medium leading-none">{userName}</p>
            <p className="text-xs text-sidebar-foreground/60 mt-1">{roleLabel}</p>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 border-b bg-card/60 backdrop-blur sticky top-0 z-30 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Invopal</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{roleLabel}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative h-9 w-9 rounded-full bg-secondary grid place-items-center hover:bg-beige">
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold grid place-items-center">
                  {unread}
                </span>
              )}
            </button>
          </div>
        </header>
        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}