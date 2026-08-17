import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../lib/cart-context";
import { formatCurrency } from "../lib/format";
import { EmptyState } from "../components/States";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, restaurantName, updateQuantity, removeItem, clearCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={<ShoppingBag size={40} />}
          title="Your cart is empty"
          description="Browse restaurants and add some delicious food to get started."
          action={
            <Link to="/" className="rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700">
              Browse restaurants
            </Link>
          }
        />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Your Cart</h1>
        <button onClick={clearCart} className="text-sm font-medium text-stone-500 hover:text-rose-600">
          Clear cart
        </button>
      </div>
      <p className="mt-1 text-sm text-stone-500">Ordering from {restaurantName}</p>

      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div key={item.menuItemId} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-4">
            <div className="flex-1">
              <p className="font-semibold text-stone-900">{item.name}</p>
              <p className="text-sm text-stone-500">{formatCurrency(item.price)}</p>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-stone-100 px-3 py-1.5">
              <button onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)} aria-label="Decrease">
                <Minus size={14} />
              </button>
              <span className="w-4 text-center text-sm font-bold">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)} aria-label="Increase">
                <Plus size={14} />
              </button>
            </div>
            <button onClick={() => removeItem(item.menuItemId)} aria-label="Remove" className="text-stone-400 hover:text-rose-600">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4">
        <div className="flex items-center justify-between text-sm text-stone-600">
          <span>Subtotal</span>
          <span className="font-semibold text-stone-900">{formatCurrency(subtotal)}</span>
        </div>
        <p className="mt-1 text-xs text-stone-400">Delivery fee and tax calculated at checkout.</p>
      </div>

      <Link
        to="/checkout"
        className="mt-6 block w-full rounded-full bg-orange-600 py-3 text-center text-sm font-semibold text-white hover:bg-orange-700"
      >
        Proceed to checkout
      </Link>
    </main>
  );
}
