import { createFileRoute } from "@tanstack/react-router";
import { formatMoney, useStore } from "@/lib/mock-store";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/cashier/reports")({ component: Reports });

function Reports() {
  const orders = useStore((s) => s.orders);
  const data = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({
    day: d,
    revenue: 200 + i * 95 + (i % 2 === 0 ? 60 : 20),
    orders: 12 + i * 3,
  }));
  const totalRev = orders.filter((o) => o.paid).reduce((s, o) => s + o.total, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Reports</h1>
        <p className="text-sm text-muted-foreground">Sales performance overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Weekly revenue", value: formatMoney(data.reduce((s, d) => s + d.revenue, 0)) },
          { label: "Today (paid)", value: formatMoney(totalRev) },
          { label: "Orders this week", value: data.reduce((s, d) => s + d.orders, 0) },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-card border p-5 shadow-card">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold text-primary">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-card border p-5 shadow-card">
        <h2 className="font-semibold mb-4">Daily revenue</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.89 0.02 75)" />
              <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
              <Bar dataKey="revenue" fill="var(--primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}