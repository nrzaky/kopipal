import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, QrCode, MonitorCog, ChefHat, ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Invopal POS — Smart QR Ordering & Coffee Shop Management" },
      { name: "description", content: "QR ordering, kitchen display, cashier POS, and admin analytics for modern cafes." },
      { property: "og:title", content: "Invopal POS" },
      { property: "og:description", content: "Smart QR ordering & POS platform for modern cafes." },
    ],
  }),
  component: Index,
});

function Index() {
  const roles = [
    { to: "/menu", label: "Customer Menu", desc: "Scan & order from a table", icon: QrCode, hint: "table=07" },
    { to: "/cashier", label: "Cashier", desc: "POS, payments, walk-in orders", icon: MonitorCog, hint: "Dashboard" },
    { to: "/kitchen", label: "Kitchen / Barista", desc: "Live Kanban order queue", icon: ChefHat, hint: "KDS" },
    { to: "/admin", label: "Admin", desc: "Analytics, users, menu, vouchers", icon: ShieldCheck, hint: "Full access" },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-cream">
      <header className="max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground grid place-items-center">
            <Coffee className="h-5 w-5" />
          </div>
          <span className="font-semibold tracking-tight">Invopal POS</span>
        </div>
        <Link to="/menu" className="text-sm font-medium text-primary hover:text-accent">
          Try customer menu →
        </Link>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-12 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-beige text-primary text-xs font-semibold tracking-wider uppercase">
          QR Ordering · POS · KDS · Admin
        </span>
        <h1 className="mt-6 text-5xl md:text-6xl font-semibold text-primary leading-[1.05] max-w-3xl mx-auto">
          The complete platform for modern coffee shops.
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          One system for customers, cashiers, baristas, and owners. Scan-to-order, real-time kitchen queues, and revenue analytics — all in one premium experience.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/menu" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-soft">
            Launch demo <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/admin" className="inline-flex items-center gap-2 border border-input bg-card text-foreground px-5 py-3 rounded-lg font-medium hover:bg-secondary transition">
            Explore admin
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="text-xs uppercase tracking-widest text-muted-foreground text-center mb-6">Pick a role to demo</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="group rounded-2xl bg-card border p-6 hover:-translate-y-1 transition shadow-card hover:shadow-soft"
            >
              <div className="h-11 w-11 rounded-xl bg-secondary text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                <r.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{r.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
              <p className="mt-4 text-xs font-medium text-accent">{r.hint} →</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t bg-card/40">
        <div className="max-w-6xl mx-auto px-6 py-6 text-xs text-muted-foreground flex items-center justify-between">
          <span>© 2026 Invopal POS</span>
          <span>Premium Roast · Mobile-first customer · Desktop-first admin</span>
        </div>
      </footer>
    </div>
  );
}