import { createFileRoute } from "@tanstack/react-router";
import { formatMoney, useStore } from "@/lib/mock-store";
import { TrendingUp, ShoppingBag, Users, Star } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from "recharts";

export const Route = createFileRoute("/admin/")({ component: AdminDash });

function AdminDash() {
  const orders = useStore((s) => s.orders);
  const menu = useStore((s) => s.menu);

  const revenue = orders.filter((o) => o.paid).reduce((s, o) => s + o.total, 0);
  const customers = new Set(orders.map((o) => o.customerName)).size;

  const tally = new Map<string, number>();
  orders.forEach((o) => o.items.forEach((i) => tally.set(i.menuId, (tally.get(i.menuId) || 0) + i.quantity)));
  const best = [...tally.entries()]
    .map(([id, q]) => ({ item: menu.find((m) => m.id === id)!, qty: q }))
    .filter((x) => x.item).sort((a, b) => b.qty - a.qty).slice(0, 5);

  const dailyData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({ day: d, revenue: 280 + i * 110 + (i % 2 ? 80 : 30) }));
  const monthly = Array.from({ length: 12 }).map((_, i) => ({ m: ["J","F","M","A","M","J","J","A","S","O","N","D"][i], v: 4000 + i * 320 + (i % 3) * 600 }));

  const stats = [
    { label: "Revenue (7d)", value: formatMoney(dailyData.reduce((s, d) => s + d.revenue, 0)), icon: TrendingUp, delta: "+12.4%" },
    { label: "Orders", value: orders.length, icon: ShoppingBag, delta: "+5" },
    { label: "Customers", value: customers, icon: Users, delta: "+2" },
    { label: "Paid revenue today", value: formatMoney(revenue), icon: Star, delta: "+8.1%" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Welcome back, Amelia</h1>
        <p className="text-sm text-muted-foreground">Your shop at a glance.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-card border p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
              <s.icon className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-foreground">{s.value}</p>
            <p className="text-xs text-emerald-700 mt-1">{s.delta} vs last period</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-card border p-5 shadow-card">
          <h2 className="font-semibold mb-4">Daily revenue</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyData}>
                <defs>
                  <linearGradient id="rev" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.89 0.02 75)" />
                <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area dataKey="revenue" stroke="var(--primary)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-card border p-5 shadow-card">
          <h2 className="font-semibold">Top sellers</h2>
          <ul className="mt-4 space-y-3">
            {best.map((b, i) => (
              <li key={b.item.id} className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-primary text-xs font-semibold grid place-items-center">{i + 1}</span>
                <img src={b.item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{b.item.name}</p>
                  <p className="text-xs text-muted-foreground">{b.qty} sold</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-card border p-5 shadow-card">
        <h2 className="font-semibold mb-4">Monthly trend</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.89 0.02 75)" />
              <XAxis dataKey="m" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
              <Line type="monotone" dataKey="v" stroke="var(--primary)" strokeWidth={2.5} dot={{ fill: "var(--accent)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}