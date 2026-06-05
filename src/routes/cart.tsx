import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { actions, formatMoney, useStore } from "@/lib/mock-store";

export const Route = createFileRoute("/cart")({ component: Cart });

function Cart() {
  const cart = useStore((s) => s.cart);
  const navigate = useNavigate();

  const subtotal = cart.reduce((s, i) => s + (i.unitPrice + i.modifiers.reduce((a, m) => a + m.price, 0)) * i.quantity, 0);
  const tax = +(subtotal * 0.08).toFixed(2);
  const service = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + tax + service).toFixed(2);

  return (
    <div className="min-h-screen bg-background pb-40">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link to="/menu" className="h-10 w-10 grid place-items-center rounded-full bg-secondary"><ArrowLeft className="h-4 w-4" /></Link>
          <h1 className="font-semibold">Your cart · Table 07</h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-5">
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link to="/menu" className="mt-4 inline-block text-primary font-medium">Browse menu →</Link>
          </div>
        ) : (
          <ul className="divide-y bg-card rounded-2xl shadow-card border">
            {cart.map((i) => {
              const lineUnit = i.unitPrice + i.modifiers.reduce((a, m) => a + m.price, 0);
              return (
                <li key={i.id} className="p-4 flex gap-3">
                  <div className="flex-1">
                    <p className="font-medium">{i.name}</p>
                    {i.modifiers.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">{i.modifiers.map((m) => m.value).join(" · ")}</p>
                    )}
                    {i.notes && <p className="text-xs italic text-muted-foreground mt-1">"{i.notes}"</p>}
                    <div className="mt-3 flex items-center gap-2 bg-secondary rounded-full w-fit px-1 py-1">
                      <button onClick={() => actions.updateCartQty(i.id, i.quantity - 1)} className="h-7 w-7 rounded-full bg-card grid place-items-center"><Minus className="h-3 w-3" /></button>
                      <span className="font-semibold w-5 text-center text-sm">{i.quantity}</span>
                      <button onClick={() => actions.updateCartQty(i.id, i.quantity + 1)} className="h-7 w-7 rounded-full bg-card grid place-items-center"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">{formatMoney(lineUnit * i.quantity)}</p>
                    <button onClick={() => actions.updateCartQty(i.id, 0)} className="mt-3 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {cart.length > 0 && (
          <div className="mt-5 bg-card rounded-2xl border shadow-card p-5 space-y-2 text-sm">
            <Row label="Subtotal" value={formatMoney(subtotal)} />
            <Row label="Tax (8%)" value={formatMoney(tax)} />
            <Row label="Service (5%)" value={formatMoney(service)} />
            <div className="border-t pt-3 mt-2 flex justify-between text-base font-semibold text-primary">
              <span>Total</span><span>{formatMoney(total)}</span>
            </div>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-card/95 backdrop-blur border-t p-4">
          <div className="max-w-3xl mx-auto">
            <button onClick={() => navigate({ to: "/checkout" })} className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-95">
              Continue to checkout · {formatMoney(total)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="text-foreground">{value}</span></div>;
}