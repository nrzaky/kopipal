import { createFileRoute } from "@tanstack/react-router";
import { actions, formatMoney, useStore } from "@/lib/mock-store";

export const Route = createFileRoute("/admin/menu")({ component: MenuMgmt });

function MenuMgmt() {
  const menu = useStore((s) => s.menu);

  return (
    <div className="p-6 space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Menu</h1>
        <p className="text-sm text-muted-foreground">Categories, products, modifiers, and availability.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {menu.map((m) => (
          <div key={m.id} className="rounded-2xl bg-card border shadow-card overflow-hidden">
            <img src={m.image} alt="" className="w-full aspect-[4/3] object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{m.category}</p>
                </div>
                <span className="font-semibold text-primary">{formatMoney(m.price)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{m.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{m.modifiers.length} modifier group{m.modifiers.length !== 1 && "s"}</span>
                <button onClick={() => actions.toggleMenuAvailable(m.id)} className={`px-3 h-8 rounded-full text-xs font-medium ${m.available ? "bg-emerald-100 text-emerald-700" : "bg-secondary text-muted-foreground"}`}>
                  {m.available ? "Available" : "Sold out"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}