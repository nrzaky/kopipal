import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Users, BookOpen, QrCode, Ticket, BarChart3 } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Invopal POS" }] }),
  component: () => (
    <DashboardShell
      roleLabel="Admin"
      userName="Amelia Chen"
      navItems={[
        { to: "/admin", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
        { to: "/admin/users", label: "User Management", icon: <Users className="h-4 w-4" /> },
        { to: "/admin/menu", label: "Menu Management", icon: <BookOpen className="h-4 w-4" /> },
        { to: "/admin/tables", label: "Tables & QR", icon: <QrCode className="h-4 w-4" /> },
        { to: "/admin/vouchers", label: "Vouchers", icon: <Ticket className="h-4 w-4" /> },
        { to: "/admin/reports", label: "Reports", icon: <BarChart3 className="h-4 w-4" /> },
      ]}
    />
  ),
});