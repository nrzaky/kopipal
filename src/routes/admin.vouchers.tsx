import { createFileRoute } from "@tanstack/react-router";
import { actions, useStore } from "@/lib/mock-store";
import { Ticket, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/vouchers")({ component: Vouchers });

function Vouchers() {
  const vouchers = useStore((s) => s.vouchers);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ code: "", type: "percent" as "percent" | "fixed", value: 10, expiresAt: "2026-12-31" });

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Vouchers</h1>
          <p className="text-sm text-muted-foreground">Discount codes for marketing and loyalty.</p>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2">
          <Plus className="h-4 w-4" /> New voucher
        </button>
      </div>

      {open && (
        <div className="rounded-2xl bg-card border p-5 shadow-card grid md:grid-cols-5 gap-3">
          <input placeholder="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} className="h-10 px-3 rounded-lg bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as never })} className="h-10 px-3 rounded-lg bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent">
            <option value="percent">Percent</option><option value="fixed">Fixed</option>
          </select>
          <input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} className="h-10 px-3 rounded-lg bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <input type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} className="h-10 px-3 rounded-lg bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          <button onClick={() => { if(!form.code) return; actions.addVoucher({ ...form, active: true }); setOpen(false); toast.success("Voucher created"); }} className="h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Create</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {vouchers.map((v) => (
          <div key={v.id} className="rounded-2xl bg-card border shadow-card p-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-accent text-accent-foreground grid place-items-center">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-primary tracking-wider">{v.code}</p>
                <p className="text-xs text-muted-foreground">Expires {v.expiresAt}</p>
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold text-primary">
              {v.type === "percent" ? `${v.value}%` : `$${v.value}`}
              <span className="ml-2 text-sm font-normal text-muted-foreground">{v.type === "percent" ? "off" : "discount"}</span>
            </p>
            <p className="mt-1 text-xs"><span className={v.active ? "text-emerald-700" : "text-muted-foreground"}>{v.active ? "Active" : "Inactive"}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}