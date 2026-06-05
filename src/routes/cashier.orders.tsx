import { createFileRoute } from "@tanstack/react-router";
import { actions, formatMoney, useStore, type OrderStatus } from "@/lib/mock-store";
import { StatusBadge } from "./cashier.index";
import { Printer } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/cashier/orders")({ component: Orders });

function Orders() {
  const orders = useStore((s) => s.orders);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const list = orders.filter((o) => filter === "all" || o.status === filter);

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Orders</h1>
          <p className="text-sm text-muted-foreground">All orders across the floor.</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(["all", "waiting_payment", "paid", "queued", "processing", "ready", "completed"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`h-8 px-3.5 rounded-full text-xs font-medium ${filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-beige"}`}>
            {f === "all" ? "All" : f.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-card border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground bg-secondary/60">
            <tr><th className="text-left px-5 py-3">#</th><th className="text-left">Table</th><th className="text-left">Customer</th><th className="text-left">Items</th><th className="text-left">Status</th><th className="text-right">Total</th><th className="text-right px-5">Action</th></tr>
          </thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.id} className="border-t hover:bg-secondary/40">
                <td className="px-5 py-3 font-semibold text-primary">{o.number}</td>
                <td>{o.tableNumber}</td>
                <td>{o.customerName}</td>
                <td className="text-muted-foreground">{o.items.length} item{o.items.length > 1 ? "s" : ""}</td>
                <td><StatusBadge status={o.status} /></td>
                <td className="text-right font-medium">{formatMoney(o.total)}</td>
                <td className="text-right px-5">
                  <button onClick={() => { toast.success(`Receipt printed for ${o.number}`); }} className="inline-flex items-center gap-1.5 text-primary hover:text-accent text-xs font-medium">
                    <Printer className="h-3.5 w-3.5" /> Print
                  </button>
                  {o.status === "waiting_payment" && (
                    <button onClick={() => { actions.setOrderStatus(o.id, "paid"); toast.success(`${o.number} marked paid`); }} className="ml-3 inline-flex items-center text-xs font-medium text-emerald-700 hover:underline">
                      Mark paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}