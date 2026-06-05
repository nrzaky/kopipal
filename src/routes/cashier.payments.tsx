import { createFileRoute } from "@tanstack/react-router";
import { actions, formatMoney, useStore } from "@/lib/mock-store";
import { CheckCircle2, CreditCard } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cashier/payments")({ component: Payments });

function Payments() {
  const orders = useStore((s) => s.orders);
  const pending = orders.filter((o) => o.status === "waiting_payment");
  const recent = orders.filter((o) => o.paid).slice(0, 8);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Payments</h1>
        <p className="text-sm text-muted-foreground">Verify cashier payments and review history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-card border shadow-card">
          <div className="p-5 border-b flex items-center justify-between">
            <h2 className="font-semibold">Awaiting verification</h2>
            <span className="text-xs bg-destructive/10 text-destructive px-2 py-1 rounded-full">{pending.length}</span>
          </div>
          <ul className="divide-y">
            {pending.length === 0 && <li className="p-8 text-center text-sm text-muted-foreground">All caught up.</li>}
            {pending.map((o) => (
              <li key={o.id} className="p-5 flex items-center gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-primary">{o.number} · Table {o.tableNumber}</p>
                  <p className="text-xs text-muted-foreground">{o.customerName} · {o.items.length} items</p>
                </div>
                <span className="font-semibold text-primary">{formatMoney(o.total)}</span>
                <button onClick={() => { actions.setOrderStatus(o.id, "paid"); toast.success("Payment confirmed"); }} className="h-9 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verify
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-card border shadow-card">
          <div className="p-5 border-b flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />
            <h2 className="font-semibold">Recent payments</h2>
          </div>
          <ul className="divide-y">
            {recent.map((o) => (
              <li key={o.id} className="p-4 flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium">{o.number} <span className="text-muted-foreground">· {o.payment === "online" ? "Online" : "Cashier"}</span></p>
                  <p className="text-xs text-muted-foreground">Table {o.tableNumber} · {o.customerName}</p>
                </div>
                <span className="font-semibold text-primary">{formatMoney(o.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}