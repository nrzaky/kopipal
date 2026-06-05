import { createFileRoute } from "@tanstack/react-router";
import { actions, useStore } from "@/lib/mock-store";
import { Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/users")({ component: UsersPage });

function UsersPage() {
  const users = useStore((s) => s.users);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "cashier" as "admin" | "cashier" | "kitchen" });

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Users</h1>
          <p className="text-sm text-muted-foreground">Manage staff and their roles.</p>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2">
          <UserPlus className="h-4 w-4" /> New user
        </button>
      </div>

      {open && (
        <div className="rounded-2xl bg-card border p-5 shadow-card grid md:grid-cols-4 gap-3">
          <input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 px-3 rounded-lg bg-secondary focus:outline-none focus:ring-2 focus:ring-accent text-sm" />
          <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-10 px-3 rounded-lg bg-secondary focus:outline-none focus:ring-2 focus:ring-accent text-sm" />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as never })} className="h-10 px-3 rounded-lg bg-secondary focus:outline-none focus:ring-2 focus:ring-accent text-sm">
            <option value="admin">Admin</option><option value="cashier">Cashier</option><option value="kitchen">Kitchen</option>
          </select>
          <button onClick={() => { if(!form.name || !form.email) return; actions.addUser({ ...form, active: true }); setOpen(false); setForm({ name: "", email: "", role: "cashier" }); toast.success("User added"); }} className="h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Create</button>
        </div>
      )}

      <div className="rounded-2xl bg-card border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-muted-foreground bg-secondary/60">
            <tr><th className="text-left px-5 py-3">Name</th><th className="text-left">Email</th><th className="text-left">Role</th><th className="text-left">Status</th><th className="text-right px-5"></th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t">
                <td className="px-5 py-3 font-medium">{u.name}</td>
                <td className="text-muted-foreground">{u.email}</td>
                <td><span className="px-2 py-1 rounded-full bg-secondary text-xs capitalize">{u.role}</span></td>
                <td>{u.active ? <span className="text-emerald-700 text-xs font-medium">Active</span> : <span className="text-muted-foreground text-xs">Inactive</span>}</td>
                <td className="text-right px-5">
                  <button onClick={() => { actions.deleteUser(u.id); toast.success("User removed"); }} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}