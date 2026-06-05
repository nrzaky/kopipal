import { createFileRoute } from "@tanstack/react-router";
import { actions, useStore } from "@/lib/mock-store";
import { QrCode, Plus } from "lucide-react";

export const Route = createFileRoute("/admin/tables")({ component: Tables });

function Tables() {
  const tables = useStore((s) => s.tables);

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Tables & QR codes</h1>
          <p className="text-sm text-muted-foreground">Each table gets its own QR — scan to launch the menu.</p>
        </div>
        <button onClick={() => actions.addTable({ number: String(tables.length + 1).padStart(2, "0"), capacity: 2, active: true })} className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2">
          <Plus className="h-4 w-4" /> New table
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((t) => (
          <div key={t.id} className="rounded-2xl bg-card border shadow-card p-5 flex flex-col items-center text-center">
            <div className="h-32 w-32 rounded-xl bg-secondary grid place-items-center">
              <QrCode className="h-20 w-20 text-primary" />
            </div>
            <p className="mt-4 font-semibold text-primary">Table {t.number}</p>
            <p className="text-xs text-muted-foreground">Seats {t.capacity} · {t.active ? "Active" : "Closed"}</p>
            <div className="mt-3 flex gap-2 w-full">
              <button className="flex-1 h-8 rounded-lg bg-secondary text-xs font-medium">Download</button>
              <button className="flex-1 h-8 rounded-lg bg-primary text-primary-foreground text-xs font-medium">Open session</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}