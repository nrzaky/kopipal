import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, ListOrdered, CreditCard, UserPlus, BookOpen, BarChart3 } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/cashier")({
  head: () => ({ meta: [{ title: "Cashier — Invopal POS" }] }),
  component: () => (
    <DashboardShell
      roleLabel="Cashier"
      userName="Marco Bianchi"
      navItems={[
        { to: "/cashier", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
        { to: "/cashier/orders", label: "Orders", icon: <ListOrdered className="h-4 w-4" /> },
        { to: "/cashier/payments", label: "Payments", icon: <CreditCard className="h-4 w-4" /> },
        { to: "/cashier/walkin", label: "Walk-In Orders", icon: <UserPlus className="h-4 w-4" /> },
        { to: "/cashier/menu", label: "Menu Management", icon: <BookOpen className="h-4 w-4" /> },
        { to: "/cashier/reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" /> },
      ]}
    />
  ),
});