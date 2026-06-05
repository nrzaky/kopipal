import { useSyncExternalStore } from "react";

// ============ Types ============
export type Role = "admin" | "cashier" | "kitchen" | "customer";

export type Category = "Coffee" | "Non Coffee" | "Tea" | "Snack" | "Dessert";

export type ModifierOption = { id: string; label: string; price: number };
export type Modifier = {
  id: string;
  name: string;
  type: "single" | "multi";
  options: ModifierOption[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  popular?: boolean;
  available: boolean;
  modifiers: Modifier[];
};

export type CartItem = {
  id: string;
  menuId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  modifiers: { name: string; value: string; price: number }[];
  notes?: string;
};

export type OrderStatus =
  | "waiting_payment"
  | "paid"
  | "queued"
  | "processing"
  | "ready"
  | "completed";

export type Order = {
  id: string;
  number: string;
  tableId: string | null;
  tableNumber: string | null;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  service: number;
  total: number;
  status: OrderStatus;
  payment: "online" | "cashier";
  paid: boolean;
  createdAt: number;
  notes?: string;
};

export type TableRow = {
  id: string;
  number: string;
  capacity: number;
  active: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: Exclude<Role, "customer">;
  active: boolean;
};

export type Voucher = {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  expiresAt: string;
  active: boolean;
};

export type Notification = {
  id: string;
  kind: "call_waiter" | "new_order" | "payment";
  message: string;
  tableNumber?: string;
  createdAt: number;
  read: boolean;
};

// ============ Seed data ============
const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=80`;

const seedMenu: MenuItem[] = [
  {
    id: "m1",
    name: "Vanilla Latte",
    description: "Velvety espresso with steamed milk and vanilla syrup.",
    price: 4.75,
    category: "Coffee",
    image: img("photo-1572442388796-11668a67e53d"),
    popular: true,
    available: true,
    modifiers: [
      { id: "sugar", name: "Sugar Level", type: "single", options: [
        { id: "s-n", label: "Normal", price: 0 },
        { id: "s-l", label: "Less", price: 0 },
        { id: "s-0", label: "No Sugar", price: 0 },
      ]},
      { id: "ice", name: "Ice Level", type: "single", options: [
        { id: "i-n", label: "Normal", price: 0 },
        { id: "i-l", label: "Less", price: 0 },
        { id: "i-0", label: "No Ice", price: 0 },
      ]},
      { id: "extras", name: "Extras", type: "multi", options: [
        { id: "e-shot", label: "Extra Shot", price: 1.0 },
        { id: "e-syrup", label: "Extra Syrup", price: 0.5 },
      ]},
    ],
  },
  {
    id: "m2",
    name: "Flat White",
    description: "Bold double ristretto with silky micro-foam.",
    price: 4.25,
    category: "Coffee",
    image: img("photo-1517701604599-bb29b565090c"),
    popular: true,
    available: true,
    modifiers: [],
  },
  {
    id: "m3",
    name: "Iced Caramel Macchiato",
    description: "Espresso layered over milk with golden caramel drizzle.",
    price: 5.25,
    category: "Coffee",
    image: img("photo-1461023058943-07fcbe16d735"),
    available: true,
    modifiers: [],
  },
  {
    id: "m4",
    name: "Matcha Latte",
    description: "Ceremonial-grade matcha whisked with oat milk.",
    price: 5.5,
    category: "Non Coffee",
    image: img("photo-1536256263959-770b48d82b0a"),
    available: true,
    modifiers: [],
  },
  {
    id: "m5",
    name: "Earl Grey Tea",
    description: "Classic bergamot-infused black tea, served hot.",
    price: 3.5,
    category: "Tea",
    image: img("photo-1576092768241-dec231879fc3"),
    available: true,
    modifiers: [],
  },
  {
    id: "m6",
    name: "Chocolate Fudge Brownie",
    description: "Decadent gooey brownie with dark chocolate ganache.",
    price: 4.0,
    category: "Dessert",
    image: img("photo-1606313564200-e75d5e30476c"),
    popular: true,
    available: true,
    modifiers: [],
  },
  {
    id: "m7",
    name: "Avocado Toast",
    description: "Sourdough, smashed avocado, chili flakes, lime.",
    price: 7.5,
    category: "Snack",
    image: img("photo-1603046891744-1f76eb10aec3"),
    available: true,
    modifiers: [],
  },
  {
    id: "m8",
    name: "Croissant",
    description: "Buttery, flaky French-style croissant.",
    price: 3.25,
    category: "Snack",
    image: img("photo-1555507036-ab1f4038808a"),
    available: true,
    modifiers: [],
  },
  {
    id: "m9",
    name: "Tiramisu",
    description: "Mascarpone, espresso-soaked ladyfingers, cocoa.",
    price: 5.75,
    category: "Dessert",
    image: img("photo-1571877227200-a0d98ea607e9"),
    available: false,
    modifiers: [],
  },
];

const seedTables: TableRow[] = Array.from({ length: 12 }, (_, i) => ({
  id: `t${i + 1}`,
  number: String(i + 1).padStart(2, "0"),
  capacity: i % 3 === 0 ? 4 : 2,
  active: true,
}));

const seedUsers: User[] = [
  { id: "u1", name: "Amelia Chen", email: "amelia@invopal.com", role: "admin", active: true },
  { id: "u2", name: "Marco Bianchi", email: "marco@invopal.com", role: "cashier", active: true },
  { id: "u3", name: "Sofia Rivera", email: "sofia@invopal.com", role: "kitchen", active: true },
  { id: "u4", name: "James Park", email: "james@invopal.com", role: "cashier", active: false },
];

const seedVouchers: Voucher[] = [
  { id: "v1", code: "WELCOME10", type: "percent", value: 10, expiresAt: "2026-12-31", active: true },
  { id: "v2", code: "COFFEE5", type: "fixed", value: 5, expiresAt: "2026-09-30", active: true },
];

function makeOrder(
  idx: number,
  status: OrderStatus,
  tableNumber: string,
  items: { menuId: string; qty: number }[],
): Order {
  const cartItems: CartItem[] = items.map((it, i) => {
    const m = seedMenu.find((x) => x.id === it.menuId)!;
    return {
      id: `oi${idx}-${i}`,
      menuId: m.id,
      name: m.name,
      unitPrice: m.price,
      quantity: it.qty,
      modifiers: [],
    };
  });
  const subtotal = cartItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const tax = +(subtotal * 0.08).toFixed(2);
  const service = +(subtotal * 0.05).toFixed(2);
  return {
    id: `o${idx}`,
    number: `#${1000 + idx}`,
    tableId: `t${parseInt(tableNumber, 10)}`,
    tableNumber,
    customerName: ["Sarah", "Liam", "Noah", "Olivia", "Ethan"][idx % 5],
    items: cartItems,
    subtotal,
    tax,
    service,
    total: +(subtotal + tax + service).toFixed(2),
    status,
    payment: idx % 2 === 0 ? "online" : "cashier",
    paid: status !== "waiting_payment",
    createdAt: Date.now() - idx * 7 * 60 * 1000,
  };
}

const seedOrders: Order[] = [
  makeOrder(1, "waiting_payment", "03", [{ menuId: "m1", qty: 2 }, { menuId: "m6", qty: 1 }]),
  makeOrder(2, "paid", "07", [{ menuId: "m2", qty: 1 }, { menuId: "m8", qty: 2 }]),
  makeOrder(3, "queued", "01", [{ menuId: "m3", qty: 1 }]),
  makeOrder(4, "processing", "05", [{ menuId: "m4", qty: 1 }, { menuId: "m7", qty: 1 }]),
  makeOrder(5, "processing", "09", [{ menuId: "m1", qty: 1 }, { menuId: "m5", qty: 1 }]),
  makeOrder(6, "ready", "02", [{ menuId: "m6", qty: 2 }]),
  makeOrder(7, "completed", "04", [{ menuId: "m2", qty: 2 }, { menuId: "m8", qty: 1 }]),
  makeOrder(8, "completed", "06", [{ menuId: "m3", qty: 1 }, { menuId: "m6", qty: 1 }]),
];

// ============ Store ============
type State = {
  menu: MenuItem[];
  tables: TableRow[];
  users: User[];
  vouchers: Voucher[];
  orders: Order[];
  cart: CartItem[];
  notifications: Notification[];
};

let state: State = {
  menu: seedMenu,
  tables: seedTables,
  users: seedUsers,
  vouchers: seedVouchers,
  orders: seedOrders,
  cart: [],
  notifications: [
    { id: "n1", kind: "call_waiter", message: "Table 07 is calling a waiter", tableNumber: "07", createdAt: Date.now() - 60_000, read: false },
  ],
};

const listeners = new Set<() => void>();
function emit() { listeners.forEach((l) => l()); }
function set(updater: (s: State) => State) { state = updater(state); emit(); }

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}

// ============ Actions ============
export const actions = {
  addToCart(item: CartItem) {
    set((s) => ({ ...s, cart: [...s.cart, item] }));
  },
  updateCartQty(id: string, qty: number) {
    set((s) => ({
      ...s,
      cart: qty <= 0 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => c.id === id ? { ...c, quantity: qty } : c),
    }));
  },
  clearCart() { set((s) => ({ ...s, cart: [] })); },
  placeOrder(input: { customerName: string; tableNumber: string; payment: "online" | "cashier" }): Order {
    const items = state.cart;
    const subtotal = items.reduce((sum, i) => sum + (i.unitPrice + i.modifiers.reduce((a, m) => a + m.price, 0)) * i.quantity, 0);
    const tax = +(subtotal * 0.08).toFixed(2);
    const service = +(subtotal * 0.05).toFixed(2);
    const order: Order = {
      id: `o${Date.now()}`,
      number: `#${1000 + state.orders.length + 1}`,
      tableId: `t${parseInt(input.tableNumber, 10) || 0}`,
      tableNumber: input.tableNumber,
      customerName: input.customerName,
      items,
      subtotal: +subtotal.toFixed(2),
      tax,
      service,
      total: +(subtotal + tax + service).toFixed(2),
      status: input.payment === "online" ? "paid" : "waiting_payment",
      payment: input.payment,
      paid: input.payment === "online",
      createdAt: Date.now(),
    };
    set((s) => ({ ...s, orders: [order, ...s.orders], cart: [] }));
    return order;
  },
  setOrderStatus(id: string, status: OrderStatus) {
    set((s) => ({ ...s, orders: s.orders.map((o) => o.id === id ? { ...o, status, paid: status !== "waiting_payment" ? true : o.paid } : o) }));
  },
  toggleMenuAvailable(id: string) {
    set((s) => ({ ...s, menu: s.menu.map((m) => m.id === id ? { ...m, available: !m.available } : m) }));
  },
  callWaiter(tableNumber: string) {
    const n: Notification = { id: `n${Date.now()}`, kind: "call_waiter", message: `Table ${tableNumber} is calling a waiter`, tableNumber, createdAt: Date.now(), read: false };
    set((s) => ({ ...s, notifications: [n, ...s.notifications] }));
  },
  addTable(t: Omit<TableRow, "id">) {
    set((s) => ({ ...s, tables: [...s.tables, { ...t, id: `t${Date.now()}` }] }));
  },
  addUser(u: Omit<User, "id">) {
    set((s) => ({ ...s, users: [...s.users, { ...u, id: `u${Date.now()}` }] }));
  },
  deleteUser(id: string) { set((s) => ({ ...s, users: s.users.filter((u) => u.id !== id) })); },
  addVoucher(v: Omit<Voucher, "id">) {
    set((s) => ({ ...s, vouchers: [...s.vouchers, { ...v, id: `v${Date.now()}` }] }));
  },
};

export const STATUS_LABEL: Record<OrderStatus, string> = {
  waiting_payment: "Waiting Payment",
  paid: "Paid",
  queued: "Queued",
  processing: "Processing",
  ready: "Ready",
  completed: "Completed",
};

export const CATEGORIES: Category[] = ["Coffee", "Non Coffee", "Tea", "Snack", "Dessert"];

export function formatMoney(n: number) {
  return `$${n.toFixed(2)}`;
}