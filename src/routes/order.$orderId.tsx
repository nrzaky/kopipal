import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Check, Coffee, Clock } from "lucide-react";
import { STATUS_LABEL, formatMoney, useStore, type OrderStatus } from "@/lib/mock-store";

export const Route = createFileRoute("/order/$orderId")({ component: OrderPage });

const FLOW: OrderStatus[] = ["waiting_payment", "paid", "queued", "processing", "ready", "completed"];

function OrderPage() {
  const { orderId } = useParams({ from: "/order/$orderId" });
  const order = useStore((s) => s.orders.find((o) => o.id === orderId));

  if (!order) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Link to="/menu" className="text-primary">Order not found — back to menu</Link>
      </div>
    );
  }

  const stepIdx = FLOW.indexOf(order.status);

  return (
    <div className="min-h-screen bg-background pb-10">
      <header className="bg-gradient-coffee text-primary-foreground px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-primary-foreground/70">Order</p>
          <h1 className="text-3xl font-semibold mt-1">{order.number}</h1>
          <p className="text-primary-foreground/80 text-sm mt-1">Table {order.tableNumber} · {order.customerName}</p>
          <div className="mt-5 inline-flex items-center gap-2 bg-accent text-accent-foreground rounded-full px-3 py-1.5 text-xs font-semibold">
            <Clock className="h-3.5 w-3.5" /> Est. {Math.max(2, 14 - stepIdx * 2)} min
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 -mt-6">
        <div className="rounded-2xl bg-card border shadow-soft p-5">
          <h2 className="font-semibold">Order status</h2>
          <ol className="mt-5 space-y-5">
            {FLOW.map((s, i) => {
              const done = i < stepIdx;
              const active = i === stepIdx;
              return (
                <li key={s} className="flex items-center gap-4">
                  <div className={`h-8 w-8 rounded-full grid place-items-center text-xs font-semibold shrink-0 ${done ? "bg-accent text-accent-foreground" : active ? "bg-primary text-primary-foreground animate-pulse" : "bg-secondary text-muted-foreground"}`}>
                    {done ? <Check className="h-4 w-4" /> : i + 1}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${active ? "font-semibold text-primary" : done ? "text-foreground" : "text-muted-foreground"}`}>{STATUS_LABEL[s]}</p>
                  </div>
                  {i < FLOW.length - 1 && <div className="w-px h-0" />}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-5 rounded-2xl bg-card border shadow-card p-5">
          <h2 className="font-semibold flex items-center gap-2"><Coffee className="h-4 w-4 text-primary" /> Order items</h2>
          <ul className="mt-3 divide-y">
            {order.items.map((i) => (
              <li key={i.id} className="py-2.5 flex justify-between text-sm">
                <span>{i.quantity} × {i.name}</span>
                <span className="font-medium">{formatMoney(i.unitPrice * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t mt-2 pt-3 flex justify-between font-semibold text-primary">
            <span>Total</span><span>{formatMoney(order.total)}</span>
          </div>
        </div>

        <Link to="/menu" className="mt-6 block text-center text-sm text-primary font-medium hover:text-accent">← Back to menu</Link>
      </div>
    </div>
  );
}