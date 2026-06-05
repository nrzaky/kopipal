import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CreditCard, Banknote } from "lucide-react";
import { useState } from "react";
import { actions, formatMoney, useStore } from "@/lib/mock-store";

export const Route = createFileRoute("/checkout")({ component: Checkout });

function Checkout() {
  const cart = useStore((s) => s.cart);
  const [name, setName] = useState("");
  const [payment, setPayment] = useState<"online" | "cashier">("online");
  const navigate = useNavigate();

  const subtotal = cart.reduce((s, i) => s + (i.unitPrice + i.modifiers.reduce((a, m) => a + m.price, 0)) * i.quantity, 0);
  const tax = +(subtotal * 0.08).toFixed(2);
  const service = +(subtotal * 0.05).toFixed(2);
  const total = +(subtotal + tax + service).toFixed(2);

  function place() {
    if (!name.trim()) return;
    const order = actions.placeOrder({ customerName: name, tableNumber: "07", payment });
    navigate({ to: "/order/$orderId", params: { orderId: order.id } });
  }

  return (
    <div className="min-h-screen bg-background pb-40">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link to="/cart" className="h-10 w-10 grid place-items-center rounded-full bg-secondary"><ArrowLeft className="h-4 w-4" /></Link>
          <h1 className="font-semibold">Checkout</h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 pt-5 space-y-5">
        <Section title="Your name">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Sarah" className="w-full h-12 px-4 rounded-xl bg-secondary focus:outline-none focus:ring-2 focus:ring-accent" />
        </Section>

        <Section title="Order summary">
          <div className="rounded-2xl bg-card border shadow-card p-4">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Table</span><span className="font-medium">07</span></div>
            <ul className="mt-3 divide-y">
              {cart.map((i) => (
                <li key={i.id} className="py-2.5 flex justify-between text-sm">
                  <span>{i.quantity} × {i.name}</span>
                  <span className="font-medium">{formatMoney((i.unitPrice + i.modifiers.reduce((a, m) => a + m.price, 0)) * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t mt-2 pt-3 space-y-1 text-sm">
              <Row label="Subtotal" value={formatMoney(subtotal)} />
              <Row label="Tax (8%)" value={formatMoney(tax)} />
              <Row label="Service (5%)" value={formatMoney(service)} />
              <div className="flex justify-between text-base font-semibold text-primary pt-2"><span>Total</span><span>{formatMoney(total)}</span></div>
            </div>
          </div>
        </Section>

        <Section title="Payment method">
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "online", label: "Pay Online", desc: "Card / e-wallet", icon: CreditCard },
              { id: "cashier", label: "Pay at Cashier", desc: "Settle at counter", icon: Banknote },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPayment(p.id as "online" | "cashier")}
                className={`p-4 rounded-2xl border text-left transition ${payment === p.id ? "border-primary bg-primary/5" : "border-input bg-card hover:border-accent"}`}
              >
                <p.icon className="h-5 w-5 text-primary" />
                <p className="mt-2 font-medium">{p.label}</p>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </button>
            ))}
          </div>
        </Section>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-card/95 backdrop-blur border-t p-4">
        <div className="max-w-3xl mx-auto">
          <button disabled={!name.trim() || cart.length === 0} onClick={place} className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-medium disabled:opacity-50">
            Place order · {formatMoney(total)}
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<div><p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2">{title}</p>{children}</div>);
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="text-foreground">{value}</span></div>;
}