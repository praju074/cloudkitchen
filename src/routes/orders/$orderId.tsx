import { createFileRoute, redirect, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { getOrderDetails } from "../../server/orders.functions";
import { getCurrentUser } from "../../server/auth.functions";
import { submitReview } from "../../server/reviews.functions";
import { formatCurrency, ORDER_STATUS_STEPS, statusColor, statusLabel } from "../../lib/format";
import { StarRating } from "../../components/StarRating";

export const Route = createFileRoute("/orders/$orderId")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
  },
  loader: async ({ params }) => {
    const details = await getOrderDetails({ data: { id: Number(params.orderId) } });
    if (!details) throw notFound();
    return details;
  },
  component: OrderDetailPage,
});

function OrderDetailPage() {
  const { order, restaurant, items } = Route.useLoaderData();
  const isTerminalBad = order.status === "rejected" || order.status === "cancelled";
  const currentStepIndex = ORDER_STATUS_STEPS.indexOf(order.status);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-900">Order #{order.id}</h1>
        <span className={`rounded-full border px-3 py-1 text-sm font-medium ${statusColor(order.status)}`}>
          {statusLabel(order.status)}
        </span>
      </div>
      <p className="mt-1 text-sm text-stone-500">{restaurant?.name}</p>

      {!isTerminalBad && (
        <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4">
          <h2 className="mb-4 font-semibold text-stone-900">Order tracking</h2>
          <div className="space-y-4">
            {ORDER_STATUS_STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                {i <= currentStepIndex ? (
                  <CheckCircle2 size={20} className="text-emerald-600" />
                ) : (
                  <Circle size={20} className="text-stone-300" />
                )}
                <span className={i <= currentStepIndex ? "font-medium text-stone-900" : "text-stone-400"}>{statusLabel(step)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4">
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
            <span>Delivery fee</span>
            <span>{formatCurrency(order.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-stone-900">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-600">
        <h2 className="mb-2 font-semibold text-stone-900">Delivery details</h2>
        <p>{order.customerName}</p>
        <p>{order.customerPhone}</p>
        <p>{order.deliveryAddressText}</p>
        <p className="mt-2 text-xs uppercase text-stone-400">
          Payment: {order.paymentMethod} · {order.paymentStatus}
        </p>
      </div>

      {order.status === "delivered" && <ReviewSection orderId={order.id} />}
    </main>
  );
}

function ReviewSection({ orderId }: { orderId: number }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (rating === 0) {
      setError("Please select a rating.");
      setState("error");
      return;
    }
    setState("loading");
    const result = await submitReview({ data: { orderId, rating, comment } });
    if ("error" in result) {
      setError(result.error || "");
      setState("error");
      return;
    }
    setState("success");
  };

  if (state === "success") {
    return (
      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
        Thanks for your feedback! Your review has been submitted.
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4">
      <h2 className="mb-3 font-semibold text-stone-900">Rate your order</h2>
      <StarRating rating={rating} onRate={setRating} />
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Tell us about the food and delivery experience..."
        rows={3}
        className="mt-3 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
      />
      {state === "error" && <p className="mt-2 text-sm text-rose-600">{error}</p>}
      <button
        onClick={handleSubmit}
        disabled={state === "loading"}
        className="mt-3 rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
      >
        {state === "loading" ? "Submitting..." : "Submit review"}
      </button>
    </div>
  );
}
