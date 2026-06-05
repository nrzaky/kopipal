import { createFileRoute } from "@tanstack/react-router";
import { formatMoney, STATUS_LABEL, useStore } from "@/lib/mock-store";
import { TrendingUp, ShoppingBag, Clock4, Star } from "lucide-react";

export const Route = createFileRoute("/cashier/")({ component: Dash });

function Dash() {
  const orders = useStore((s) => s.orders);
  const menu = useStore((s) => s.menu);

  const revenue = orders.filter((o) => o.paid).reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "waiting_payment").length;
  const newest = orders.slice(0, 5);

  const tally = new Map<string, number>();
  orders.forEach((o) => o.items.forEach((i) => tally.set(i.menuId, (tally.get(i.menuId) || 0) + i.quantity)));
  const best = [...tally.entries()]
    .map(([id, q]) => ({ item: menu.find((m) => m.id === id)!, qty: q }))
    .filter((x) => x.item)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 4);

  const stats = [
    { label: "Today's Revenue", value: formatMoney(revenue), icon: TrendingUp, accent: "text-accent" },
    { label: "Total Orders", value: orders.length, icon: ShoppingBag, accent: "text-primary" },
    { label: "Pending Payments", value: pending, icon: Clock4, accent: "text-destructive" },
    { label: "Best Seller", value: best[0]?.item.name ?? "—", icon: Star, accent: "text-accent" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Good morning, Marco</h1>
        <p className="text-sm text-muted-foreground">Here's what's happening at the counter today.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-card border p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{s.label}</p>
              <s.icon className={`h-4 w-4 ${s.accent}`} />
            </div>
            <p className="mt-3 text-2xl font-semibold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-card border shadow-card">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="font-semibold">Latest orders</h2>
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground uppercase tracking-wider">
              <tr><th className="text-left px-5 py-2">#</th><th className="text-left">Table</th><th className="text-left">Customer</th><th className="text-left">Status</th><th className="text-right px-5">Total</th></tr>
            </thead>
            <tbody>
              {newest.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="px-5 py-3 font-semibold text-primary">{o.number}</td>
                  <td>{o.tableNumber}</td>
                  <td>{o.customerName}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td className="text-right px-5 font-medium">{formatMoney(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl bg-card border p-5 shadow-card">
          <h2 className="font-semibold">Best sellers</h2>
          <ul className="mt-4 space-y-3">
            {best.map((b, i) => (
              <li key={b.item.id} className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-full bg-secondary text-primary text-xs font-semibold grid place-items-center">{i + 1}</span>
                <img src={b.item.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-tight">{b.item.name}</p>
                  <p className="text-xs text-muted-foreground">{b.qty} sold</p>
                </div>
                <span className="text-sm font-semibold text-primary">{formatMoney(b.item.price * b.qty)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: keyof typeof STATUS_LABEL }) {
  const tone: Record<string, string> = {
    waiting_payment: "bg-destructive/10 text-destructive",
    paid: "bg-emerald-100 text-emerald-700",
    queued: "bg-beige text-primary",
    processing: "bg-accent/15 text-primary",
    ready: "bg-emerald-100 text-emerald-700",
    completed: "bg-secondary text-muted-foreground",
  };
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-medium ${tone[status]}`}>{STATUS_LABEL[status]}</span>;
}