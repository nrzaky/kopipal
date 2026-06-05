import { createFileRoute } from "@tanstack/react-router";
import { actions, formatMoney, useStore } from "@/lib/mock-store";
import { toast } from "sonner";

export const Route = createFileRoute("/cashier/menu")({ component: MenuMgmt });

function MenuMgmt() {
  const menu = useStore((s) => s.menu);

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Menu availability</h1>
        <p className="text-sm text-muted-foreground">Toggle items in real time as ingredients run out.</p>
      </div>

      <div className="rounded-2xl bg-card border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground bg-secondary/60">
            <tr><th className="text-left px-5 py-3">Item</th><th className="text-left">Category</th><th className="text-left">Price</th><th className="text-right px-5">Available</th></tr>
          </thead>
          <tbody>
            {menu.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="px-5 py-3 flex items-center gap-3">
                  <img src={m.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  <span className="font-medium">{m.name}</span>
                </td>
                <td className="text-muted-foreground">{m.category}</td>
                <td className="font-medium">{formatMoney(m.price)}</td>
                <td className="text-right px-5">
                  <button
                    onClick={() => { actions.toggleMenuAvailable(m.id); toast.success(`${m.name} ${m.available ? "marked sold out" : "reopened"}`); }}
                    className={`relative h-7 w-12 rounded-full transition ${m.available ? "bg-accent" : "bg-secondary"}`}
                  >
                    <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-card shadow transition ${m.available ? "left-[22px]" : "left-0.5"}`} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}