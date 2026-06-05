import { createFileRoute } from "@tanstack/react-router";
import { formatMoney, useStore } from "@/lib/mock-store";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/admin/reports")({ component: Reports });

function Reports() {
  const orders = useStore((s) => s.orders);
  const menu = useStore((s) => s.menu);

  const byCat = menu.map((m) => ({ name: m.category, value: 0 })).reduce<{ name: string; value: number }[]>((acc, x) => {
    const e = acc.find((a) => a.name === x.name); if (e) return acc; return [...acc, x];
  }, []);
  orders.forEach((o) => o.items.forEach((i) => {
    const m = menu.find((x) => x.id === i.menuId)!;
    const e = byCat.find((c) => c.name === m.category)!;
    e.value += i.unitPrice * i.quantity;
  }));

  const data = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => ({ day: d, revenue: 320 + i * 110, orders: 18 + i * 4 }));
  const colors = ["var(--primary)", "var(--accent)", "oklch(0.78 0.08 80)", "oklch(0.55 0.06 50)", "oklch(0.35 0.05 50)"];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Reports</h1>
        <p className="text-sm text-muted-foreground">Sales, products, revenue, orders.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: "Revenue", v: formatMoney(orders.reduce((s,o)=>s+o.total,0)) },
          { l: "Orders", v: orders.length },
          { l: "Items sold", v: orders.reduce((s,o)=>s+o.items.reduce((a,i)=>a+i.quantity,0),0) },
          { l: "Avg ticket", v: formatMoney(orders.reduce((s,o)=>s+o.total,0)/Math.max(1,orders.length)) },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl bg-card border p-5 shadow-card">
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{s.l}</p>
            <p className="mt-2 text-2xl font-semibold text-primary">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-card border p-5 shadow-card">
          <h2 className="font-semibold mb-4">Revenue by day</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.89 0.02 75)" />
                <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Bar dataKey="revenue" fill="var(--primary)" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-card border p-5 shadow-card">
          <h2 className="font-semibold mb-4">By category</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCat} dataKey="value" nameKey="name" outerRadius={90} innerRadius={50} stroke="none">
                  {byCat.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}