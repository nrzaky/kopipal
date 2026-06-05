import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, Bell, Coffee, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES, formatMoney, useStore, actions } from "@/lib/mock-store";
import { toast } from "sonner";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menu — Invopal POS" }] }),
  component: MenuPage,
});

function MenuPage() {
  const menu = useStore((s) => s.menu);
  const cart = useStore((s) => s.cart);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const navigate = useNavigate();

  const filtered = useMemo(() => menu.filter((m) =>
    (cat === "All" || m.category === cat) &&
    (q === "" || m.name.toLowerCase().includes(q.toLowerCase())),
  ), [menu, cat, q]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Table</p>
            <p className="font-semibold text-primary">07 · Welcome</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { actions.callWaiter("07"); toast.success("Waiter notified for Table 07"); }}
              className="h-10 px-3 rounded-full bg-secondary text-primary text-sm font-medium flex items-center gap-2 hover:bg-beige"
            >
              <Bell className="h-4 w-4" /> Call Waiter
            </button>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the menu…"
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-secondary border border-transparent focus:outline-none focus:border-accent text-sm"
            />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 px-3.5 h-8 rounded-full text-xs font-medium transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-beige"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-4 pt-5">
        <div className="rounded-2xl bg-gradient-coffee text-primary-foreground p-5 flex items-center gap-4 shadow-soft">
          <div className="h-12 w-12 rounded-xl bg-accent/20 grid place-items-center">
            <Coffee className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary-foreground/70">Today's roast</p>
            <p className="font-semibold leading-snug">Ethiopia Yirgacheffe — bright, floral, citrus.</p>
          </div>
        </div>

        <h2 className="mt-7 text-xl font-semibold text-primary">{cat === "All" ? "All items" : cat}</h2>
        <p className="text-sm text-muted-foreground">{filtered.length} items</p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
          {filtered.map((m) => (
            <Link
              key={m.id}
              to="/menu/$productId"
              params={{ productId: m.id }}
              className="group rounded-2xl bg-card border overflow-hidden shadow-card hover:shadow-soft hover:-translate-y-0.5 transition"
            >
              <div className="aspect-square overflow-hidden bg-secondary relative">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                {m.popular && (
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-accent text-accent-foreground text-[10px] font-semibold px-2 py-1 rounded-full">
                    <Star className="h-3 w-3 fill-current" /> Popular
                  </span>
                )}
                {!m.available && (
                  <span className="absolute inset-0 bg-background/70 grid place-items-center text-xs font-semibold text-primary">Sold Out</span>
                )}
              </div>
              <div className="p-3">
                <p className="font-medium text-sm leading-tight line-clamp-1">{m.name}</p>
                <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">{m.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">{formatMoney(m.price)}</span>
                  <span className="text-[11px] text-accent font-medium">View →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {cartCount > 0 && (
        <button
          onClick={() => navigate({ to: "/cart" })}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-primary text-primary-foreground h-14 px-6 rounded-full shadow-soft flex items-center gap-3 font-medium hover:opacity-95"
        >
          <ShoppingBag className="h-5 w-5" />
          View cart · {cartCount} item{cartCount > 1 ? "s" : ""}
        </button>
      )}
    </div>
  );
}