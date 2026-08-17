import { createFileRoute, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, LogOut, Trash2 } from "lucide-react";
import { getAddresses, addAddress, deleteAddress } from "../server/address.functions";
import { getCurrentUser } from "../server/auth.functions";
import { useAuth } from "../lib/auth-context";
import { EmptyState } from "../components/States";

export const Route = createFileRoute("/profile")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    return { profileUser: user };
  },
  loader: async () => ({ addresses: await getAddresses() }),
  component: ProfilePage,
});

function ProfilePage() {
  const { profileUser } = Route.useRouteContext();
  const { addresses: initial } = Route.useLoaderData();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();

  const [addresses, setAddresses] = useState(initial);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: "Home", line1: "", line2: "", city: "", state: "", postalCode: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleAdd = async () => {
    setSaving(true);
    setError("");
    const result = await addAddress({ data: { ...form, isDefault: addresses.length === 0 } });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    setAddresses((prev) => [result.address, ...prev]);
    setShowForm(false);
    setForm({ label: "Home", line1: "", line2: "", city: "", state: "", postalCode: "", phone: "" });
  };

  const handleDelete = async (id: number) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    await deleteAddress({ data: { id } });
  };

  const handleLogout = async () => {
    await logout();
    await router.invalidate();
    navigate({ to: "/" });
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">My Profile</h1>
          <p className="mt-1 text-sm text-stone-500">
            {profileUser.name} · {profileUser.email}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-stone-900">Saved addresses</h2>
          <button onClick={() => setShowForm((s) => !s)} className="text-sm font-medium text-orange-600 hover:underline">
            {showForm ? "Cancel" : "+ Add Address"}
          </button>
        </div>

        {showForm && (
          <div className="mt-3 space-y-3 rounded-xl border border-stone-200 bg-white p-4">
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Label (e.g. Home)"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
                className="col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1"
              />
              <input
                placeholder="Phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1"
              />
              <input
                placeholder="Address line 1"
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
                className="col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Address line 2 (optional)"
                value={form.line2}
                onChange={(e) => setForm({ ...form, line2: e.target.value })}
                className="col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="State"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
              <input
                placeholder="Postal code"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1"
              />
            </div>
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <button
              onClick={handleAdd}
              disabled={saving}
              className="w-full rounded-full bg-stone-900 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save address"}
            </button>
          </div>
        )}

        <div className="mt-3 space-y-2">
          {addresses.length === 0 && !showForm ? (
            <EmptyState icon={<MapPin size={32} />} title="No saved addresses" description="Add an address to speed up checkout." />
          ) : (
            addresses.map((address) => (
              <div key={address.id} className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4">
                <div>
                  <p className="font-semibold text-stone-900">
                    {address.label} {address.isDefault && <span className="text-xs font-normal text-emerald-600">(default)</span>}
                  </p>
                  <p className="text-sm text-stone-600">
                    {address.line1}
                    {address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.state} {address.postalCode}
                  </p>
                </div>
                <button onClick={() => handleDelete(address.id)} className="text-stone-400 hover:text-rose-600">
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
