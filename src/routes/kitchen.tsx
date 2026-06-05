import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, Clock, Play, Check, Flame } from "lucide-react";
import { actions, useStore, type Order, type OrderStatus } from "@/lib/mock-store";

export const Route = createFileRoute("/kitchen")({
  head: () => ({ meta: [{ title: "Kitchen Display — Invopal POS" }] }),
  component: Kitchen,
});

const COLUMNS: { id: OrderStatus; label: string; tint: string }[] = [
  { id: "queued", label: "New Orders", tint: "bg-beige" },
  { id: "processing", label: "Processing", tint: "bg-accent/15" },
  { id: "ready", label: "Ready", tint: "bg-emerald-100" },
  { id: "completed", label: "Completed", tint: "bg-secondary" },
];

function elapsed(ts: number) {
  const m = Math.floor((Date.now() - ts) / 60_000);
  return `${m}m ago`;
}

function Kitchen() {
  const orders = useStore((s) => s.orders);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground grid place-items-center"><Coffee className="h-5 w-5" /></div>
            <div>
              <p className="font-semibold">Kitchen Display System</p>
              <p className="text-xs text-muted-foreground">Live · {orders.filter((o) => ["queued", "processing"].includes(o.status)).length} active</p>
            </div>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back</Link>
        </div>
      </header>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const list = orders.filter((o) => o.status === col.id);
          return (
            <div key={col.id} className="rounded-2xl border bg-card flex flex-col min-h-[60vh]">
              <div className={`px-4 py-3 rounded-t-2xl ${col.tint} flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                  {col.id === "queued" && <Flame className="h-4 w-4 text-primary" />}
                  <span className="font-semibold text-primary">{col.label}</span>
                </div>
                <span className="text-xs font-semibold bg-card px-2 py-0.5 rounded-full">{list.length}</span>
              </div>
              <div className="p-3 space-y-3 flex-1">
                {list.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-10">No orders</p>
                )}
                {list.map((o) => <OrderCard key={o.id} order={o} status={col.id} />)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OrderCard({ order, status }: { order: Order; status: OrderStatus }) {
  const nextStatus: Partial<Record<OrderStatus, { label: string; to: OrderStatus; icon: React.ElementType }>> = {
    queued: { label: "Start", to: "processing", icon: Play },
    processing: { label: "Mark Ready", to: "ready", icon: Check },
    ready: { label: "Complete", to: "completed", icon: Check },
  };
  const next = nextStatus[status];

  return (
    <div className="rounded-xl bg-background border p-3 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-primary">{order.number}</p>
          <p className="text-[11px] text-muted-foreground">Table {order.tableNumber} · {order.customerName}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground"><Clock className="h-3 w-3" />{elapsed(order.createdAt)}</span>
      </div>
      <ul className="mt-2.5 space-y-1.5 text-sm">
        {order.items.map((i) => (
          <li key={i.id} className="flex justify-between">
            <span><span className="font-semibold text-primary mr-1">{i.quantity}×</span>{i.name}</span>
          </li>
        ))}
      </ul>
      {next && (
        <button
          onClick={() => actions.setOrderStatus(order.id, next.to)}
          className="mt-3 w-full h-9 rounded-lg bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 hover:opacity-95"
        >
          <next.icon className="h-4 w-4" /> {next.label}
        </button>
      )}
    </div>
  );
}