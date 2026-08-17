import { createFileRoute, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getAddresses, addAddress } from "../server/address.functions";
import { getRestaurantBySlug } from "../server/catalog.functions";
import { placeOrder } from "../server/orders.functions";
import { getCurrentUser } from "../server/auth.functions";
import { useCart } from "../lib/cart-context";
import { formatCurrency } from "../lib/format";
import { EmptyState } from "../components/States";

export const Route = createFileRoute("/checkout")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
  },
  loader: async () => {
    const addresses = await getAddresses();
    return { addresses };
  },
  component: CheckoutPage,
});

function CheckoutPage() {
  const { addresses } = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const { items, restaurantId, restaurantSlug, restaurantName, subtotal, clearCart } = useCart();

  const [addressList, setAddressList] = useState(addresses);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? null
  );
  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(2.99);

  useEffect(() => {
    if (restaurantSlug) {
      getRestaurantBySlug({ data: { slug: restaurantSlug } }).then((data) => {
        if (data) setDeliveryFee(Number(data.restaurant.deliveryFee ?? 2.99));
      });
    }
  }, [restaurantSlug]);

  if (items.length === 0 || !restaurantId) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <EmptyState title="Your cart is empty" description="Add items to your cart before checking out." />
      </main>
    );
  }

  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = subtotal + tax + deliveryFee;

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setError("Please select or add a delivery address.");
      return;
    }
    setPlacing(true);
    setError("");
    const result = await placeOrder({
      data: {
        restaurantId,
        addressId: selectedAddressId,
        items: items.map((i) => ({ menuItemId: i.menuItemId, name: i.name, price: i.price, quantity: i.quantity })),
        deliveryFee,
        paymentMethod,
      },
    });
    setPlacing(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    clearCart();
    await router.invalidate();
    navigate({ to: "/orders/$orderId", params: { orderId: String(result.orderId) } });
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-stone-900">Checkout</h1>
      <p className="mt-1 text-sm text-stone-500">Ordering from {restaurantName}</p>

      <section className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-stone-900">Delivery address</h2>
          <button onClick={() => setShowForm((s) => !s)} className="text-sm font-medium text-orange-600 hover:underline">
            {showForm ? "Cancel" : "+ Add Address"}
          </button>
        </div>

        {showForm && (
          <AddressForm
            onSaved={(address) => {
              setAddressList((prev) => [address, ...prev]);
              setSelectedAddressId(address.id);
              setShowForm(false);
            }}
          />
        )}

        <div className="mt-3 space-y-2">
          {addressList.map((address) => (
            <label
              key={address.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${
                selectedAddressId === address.id ? "border-orange-500 bg-orange-50" : "border-stone-200 bg-white"
              }`}
            >
              <input
                type="radio"
                name="address"
                checked={selectedAddressId === address.id}
                onChange={() => setSelectedAddressId(address.id)}
                className="mt-1"
              />
              <div>
                <p className="font-semibold text-stone-900">{address.label}</p>
                <p className="text-stone-600">
                  {address.line1}
                  {address.line2 ? `, ${address.line2}` : ""}, {address.city}, {address.state} {address.postalCode}
                </p>
              </div>
            </label>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-semibold text-stone-900">Payment method</h2>
        <div className="mt-2 flex gap-3">
          {["cod", "card"].map((method) => (
            <button
              key={method}
              onClick={() => setPaymentMethod(method)}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                paymentMethod === method ? "border-orange-500 bg-orange-50 text-orange-700" : "border-stone-200 text-stone-600"
              }`}
            >
              {method === "cod" ? "Cash on Delivery" : "Card"}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-stone-200 bg-white p-4 text-sm">
        <div className="flex justify-between text-stone-600">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="mt-1 flex justify-between text-stone-600">
          <span>Delivery fee</span>
          <span>{formatCurrency(deliveryFee)}</span>
        </div>
        <div className="mt-1 flex justify-between text-stone-600">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="mt-2 flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </section>

      {error && <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}

      <button
        onClick={handlePlaceOrder}
        disabled={placing}
        className="mt-6 w-full rounded-full bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
      >
        {placing ? "Placing order..." : `Place order · ${formatCurrency(total)}`}
      </button>
    </main>
  );
}

function AddressForm({ onSaved }: { onSaved: (address: any) => void }) {
  const [form, setForm] = useState({ label: "Home", line1: "", line2: "", city: "", state: "", postalCode: "", phone: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    setSaving(true);
    setError("");
    const result = await addAddress({ data: { ...form, isDefault: false } });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    onSaved(result.address);
  };

  return (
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
        onClick={handleSave}
        disabled={saving}
        className="w-full rounded-full bg-stone-900 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save address"}
      </button>
    </div>
  );
}
