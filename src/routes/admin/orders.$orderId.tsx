import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { adminGetOrderDetails, adminUpdateOrderStatus } from "../../server/orders.functions";
import { formatCurrency, statusColor, statusLabel } from "../../lib/format";

export const Route = createFileRoute("/admin/orders/$orderId")({
  loader: async ({ params }) => {
    const details = await adminGetOrderDetails({ data: { id: Number(params.orderId) } });
    if (!details) throw notFound();
    return details;
  },
  component: AdminOrderDetailPage,
});

const NEXT_ACTIONS: Record<string, { label: string; status: string; tone: string }[]> = {
  placed: [
    { label: "Accept", status: "accepted", tone: "bg-emerald-600 hover:bg-emerald-700" },
    { label: "Reject", status: "rejected", tone: "bg-rose-600 hover:bg-rose-700" },
  ],
  accepted: [
    { label: "Mark Preparing", status: "preparing", tone: "bg-orange-600 hover:bg-orange-700" },
    { label: "Cancel", status: "cancelled", tone: "bg-rose-600 hover:bg-rose-700" },
  ],
  preparing: [{ label: "Mark Ready", status: "ready", tone: "bg-orange-600 hover:bg-orange-700" }],
  ready: [{ label: "Mark Out for Delivery", status: "out_for_delivery", tone: "bg-orange-600 hover:bg-orange-700" }],
  out_for_delivery: [{ label: "Mark Delivered", status: "delivered", tone: "bg-emerald-600 hover:bg-emerald-700" }],
};

function AdminOrderDetailPage() {
  const { order, restaurant, customer, items } = Route.useLoaderData();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const handleUpdate = async (status: string) => {
    setUpdating(true);
    setError("");
    const result = await adminUpdateOrderStatus({ data: { id: order.id, status } });
    setUpdating(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    await router.invalidate();
  };

  const actions = NEXT_ACTIONS[order.status] ?? [];

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Order #{order.id}</h1>
        <span className={`rounded-full border px-3 py-1 text-sm font-medium ${statusColor(order.status)}`}>{statusLabel(order.status)}</span>
      </div>
      <p className="mt-1 text-sm text-stone-500">{restaurant?.name}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm">
          <h2 className="mb-2 font-semibold text-stone-900">Order information</h2>
          <p className="text-stone-600">Placed: {new Date(order.createdAt).toLocaleString()}</p>
          <p className="text-stone-600">Payment method: {order.paymentMethod}</p>
          <p className="text-stone-600">Payment status: {order.paymentStatus}</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-4 text-sm">
          <h2 className="mb-2 font-semibold text-stone-900">Customer information</h2>
          <p className="text-stone-600">{customer?.name}</p>
          <p className="text-stone-600">{order.customerPhone || customer?.phone}</p>
          <p className="text-stone-600">{order.deliveryAddressText}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-4">
        <h2 className="mb-3 font-semibold text-stone-900">Items</h2>
        <div className="space-y-2 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span className="text-stone-700">
                {item.quantity} × {item.name}
              </span>
              <span className="font-medium text-stone-900">{formatCurrency(Number(item.price) * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 border-t border-stone-200 pt-3 text-sm text-stone-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery charge</span>
            <span>{formatCurrency(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>-{formatCurrency(order.discount)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-stone-900">
            <span>Final total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      {error && <p className="mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}

      {actions.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {actions.map((action) => (
            <button
              key={action.status}
              onClick={() => handleUpdate(action.status)}
              disabled={updating}
              className={`rounded-full px-5 py-2 text-sm font-semibold text-white disabled:opacity-60 ${action.tone}`}
            >
              {updating ? "Updating..." : action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
