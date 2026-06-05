import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { actions, formatMoney, useStore } from "@/lib/mock-store";
import { toast } from "sonner";

export const Route = createFileRoute("/menu/$productId")({
  component: Product,
});

function Product() {
  const { productId } = useParams({ from: "/menu/$productId" });
  const item = useStore((s) => s.menu.find((m) => m.id === productId));
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [singles, setSingles] = useState<Record<string, string>>({});
  const [multis, setMultis] = useState<Record<string, string[]>>({});

  if (!item) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Link to="/menu" className="text-primary">Item not found — back to menu</Link>
      </div>
    );
  }

  const selectedModifiers = item.modifiers.flatMap((m) => {
    if (m.type === "single") {
      const sel = singles[m.id]; if (!sel) return [];
      const opt = m.options.find((o) => o.id === sel)!;
      return [{ name: m.name, value: opt.label, price: opt.price }];
    }
    return (multis[m.id] || []).map((id) => {
      const opt = m.options.find((o) => o.id === id)!;
      return { name: m.name, value: opt.label, price: opt.price };
    });
  });

  const modTotal = selectedModifiers.reduce((s, m) => s + m.price, 0);
  const lineTotal = (item.price + modTotal) * qty;

  function add() {
    actions.addToCart({
      id: `ci-${Date.now()}`,
      menuId: item!.id,
      name: item!.name,
      unitPrice: item!.price,
      quantity: qty,
      modifiers: selectedModifiers,
      notes: notes || undefined,
    });
    toast.success(`${qty} × ${item!.name} added`);
    navigate({ to: "/menu" });
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="relative">
        <img src={item.image} alt={item.name} className="w-full aspect-[4/3] object-cover" />
        <Link to="/menu" className="absolute top-4 left-4 h-10 w-10 rounded-full bg-background/90 backdrop-blur grid place-items-center">
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-5">
        <h1 className="text-2xl font-semibold text-primary">{item.name}</h1>
        <p className="text-sm text-muted-foreground mt-1.5">{item.description}</p>
        <p className="mt-3 text-xl font-semibold text-primary">{formatMoney(item.price)}</p>

        {item.modifiers.map((m) => (
          <div key={m.id} className="mt-6">
            <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">{m.name}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {m.options.map((o) => {
                const active = m.type === "single" ? singles[m.id] === o.id : (multis[m.id] || []).includes(o.id);
                return (
                  <button
                    key={o.id}
                    onClick={() => {
                      if (m.type === "single") setSingles((s) => ({ ...s, [m.id]: o.id }));
                      else setMultis((s) => {
                        const cur = s[m.id] || [];
                        return { ...s, [m.id]: cur.includes(o.id) ? cur.filter((x) => x !== o.id) : [...cur, o.id] };
                      });
                    }}
                    className={`px-4 h-10 rounded-full border text-sm transition ${active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-input hover:border-accent"}`}
                  >
                    {o.label}
                    {o.price > 0 && <span className="ml-1.5 text-xs opacity-80">+{formatMoney(o.price)}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="mt-6">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Special notes</p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. extra hot, no foam"
            className="mt-2 w-full min-h-[80px] rounded-xl bg-secondary border border-transparent focus:border-accent focus:outline-none p-3 text-sm"
          />
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Quantity</p>
          <div className="flex items-center gap-3 bg-secondary rounded-full px-1.5 py-1.5">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-8 w-8 rounded-full bg-card grid place-items-center"><Minus className="h-4 w-4" /></button>
            <span className="font-semibold w-6 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="h-8 w-8 rounded-full bg-card grid place-items-center"><Plus className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-card/95 backdrop-blur border-t p-4">
        <div className="max-w-3xl mx-auto">
          <button
            disabled={!item.available}
            onClick={add}
            className="w-full h-13 py-4 bg-primary text-primary-foreground rounded-xl font-medium flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <span>{item.available ? "Add to cart" : "Sold out"}</span>
            {item.available && <span className="opacity-80">· {formatMoney(lineTotal)}</span>}
          </button>
        </div>
      </div>
    </div>
  );
}