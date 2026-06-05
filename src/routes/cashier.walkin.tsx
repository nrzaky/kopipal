import { createFileRoute } from "@tanstack/react-router";
import { formatMoney, useStore, actions, CATEGORIES, type CartItem } from "@/lib/mock-store";
import { useState } from "react";
import { Plus, Minus, Receipt } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cashier/walkin")({ component: Walkin });

function Walkin() {
  const menu = useStore((s) => s.menu);
  const [cat, setCat] = useState<string>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("Walk-in");

  const filtered = menu.filter((m) => (cat === "All" || m.category === cat) && m.available);

  const add = (menuId: string) => {
    const m = menu.find((x) => x.id === menuId)!;
    setCart((c) => {
      const existing = c.find((x) => x.menuId === menuId);
      if (existing) return c.map((x) => x.menuId === menuId ? { ...x, quantity: x.quantity + 1 } : x);
      return [...c, { id: `wi-${Date.now()}-${menuId}`, menuId, name: m.name, unitPrice: m.price, quantity: 1, modifiers: [] }];
    });
  };
  const updateQty = (id: string, qty: number) =>
    setCart((c) => qty <= 0 ? c.filter((x) => x.id !== id) : c.map((x) => x.id === id ? { ...x, quantity: qty } : x));

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  function checkout() {
    if (cart.length === 0) return;
    cart.forEach((c) => actions.addToCart(c));
    const o = actions.placeOrder({ customerName: name, tableNumber: "WI", payment: "cashier" });
    actions.setOrderStatus(o.id, "paid");
    setCart([]);
    toast.success(`Walk-in order ${o.number} created`);
  }

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-primary">Walk-in order</h1>
        <p className="text-sm text-muted-foreground">Build an order at the counter.</p>

        <div className="mt-4 flex gap-2 flex-wrap">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`h-8 px-3.5 rounded-full text-xs font-medium ${cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-primary hover:bg-beige"}`}>{c}</button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map((m) => (
            <button key={m.id} onClick={() => add(m.id)} className="text-left rounded-xl bg-card border p-3 hover:border-accent transition shadow-card">
              <img src={m.image} alt="" className="aspect-square w-full object-cover rounded-lg" />
              <p className="mt-2 text-sm font-medium leading-tight">{m.name}</p>
              <p className="text-xs text-primary font-semibold">{formatMoney(m.price)}</p>
            </button>
          ))}
        </div>
      </div>

      <aside className="rounded-2xl bg-card border shadow-card flex flex-col h-fit lg:sticky lg:top-20">
        <div className="p-4 border-b flex items-center gap-2">
          <Receipt className="h-4 w-4 text-primary" />
          <h2 className="font-semibold">Ticket</h2>
        </div>
        <div className="p-4">
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full h-10 px-3 rounded-lg bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
        </div>
        <ul className="px-4 divide-y max-h-[40vh] overflow-y-auto">
          {cart.length === 0 && <li className="py-8 text-center text-xs text-muted-foreground">No items yet</li>}
          {cart.map((i) => (
            <li key={i.id} className="py-3 flex items-center gap-2 text-sm">
              <div className="flex-1">
                <p className="font-medium">{i.name}</p>
                <p className="text-xs text-muted-foreground">{formatMoney(i.unitPrice)} each</p>
              </div>
              <div className="flex items-center gap-1.5 bg-secondary rounded-full px-1 py-1">
                <button onClick={() => updateQty(i.id, i.quantity - 1)} className="h-6 w-6 grid place-items-center rounded-full bg-card"><Minus className="h-3 w-3" /></button>
                <span className="text-xs font-semibold w-5 text-center">{i.quantity}</span>
                <button onClick={() => updateQty(i.id, i.quantity + 1)} className="h-6 w-6 grid place-items-center rounded-full bg-card"><Plus className="h-3 w-3" /></button>
              </div>
              <span className="font-semibold text-primary w-14 text-right">{formatMoney(i.unitPrice * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="p-4 border-t space-y-1.5 text-sm">
          <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="text-foreground">{formatMoney(subtotal)}</span></div>
          <div className="flex justify-between text-muted-foreground"><span>Tax</span><span className="text-foreground">{formatMoney(tax)}</span></div>
          <div className="flex justify-between font-semibold text-primary text-base pt-2"><span>Total</span><span>{formatMoney(total)}</span></div>
          <button onClick={checkout} disabled={cart.length === 0} className="mt-3 w-full h-11 rounded-lg bg-primary text-primary-foreground font-medium disabled:opacity-50">Charge & print</button>
        </div>
      </aside>
    </div>
  );
}