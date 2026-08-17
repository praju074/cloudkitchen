import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { k as Route, s as submitReview } from "./router-BWEm0JwK.js";
import { O as ORDER_STATUS_STEPS, s as statusLabel, a as statusColor, f as formatCurrency } from "./format-BaEQ7kcp.js";
import { S as StarRating } from "./StarRating-DqdluaKJ.js";
import "@tanstack/react-router";
import "./auth.functions-rSuIAlow.js";
import "../server.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
import "drizzle-orm";
import "./index-BAQew8w1.js";
import "drizzle-orm/netlify-db";
import "drizzle-orm/pg-core";
function OrderDetailPage() {
  const {
    order,
    restaurant,
    items
  } = Route.useLoaderData();
  const isTerminalBad = order.status === "rejected" || order.status === "cancelled";
  const currentStepIndex = ORDER_STATUS_STEPS.indexOf(order.status);
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-2xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold text-stone-900", children: [
        "Order #",
        order.id
      ] }),
      /* @__PURE__ */ jsx("span", { className: `rounded-full border px-3 py-1 text-sm font-medium ${statusColor(order.status)}`, children: statusLabel(order.status) })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-stone-500", children: restaurant?.name }),
    !isTerminalBad && /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-4 font-semibold text-stone-900", children: "Order tracking" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: ORDER_STATUS_STEPS.map((step, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        i <= currentStepIndex ? /* @__PURE__ */ jsx(CheckCircle2, { size: 20, className: "text-emerald-600" }) : /* @__PURE__ */ jsx(Circle, { size: 20, className: "text-stone-300" }),
        /* @__PURE__ */ jsx("span", { className: i <= currentStepIndex ? "font-medium text-stone-900" : "text-stone-400", children: statusLabel(step) })
      ] }, step)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-3 font-semibold text-stone-900", children: "Items" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-2 text-sm", children: items.map((item) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxs("span", { className: "text-stone-700", children: [
          item.quantity,
          " × ",
          item.name
        ] }),
        /* @__PURE__ */ jsx("span", { className: "font-medium text-stone-900", children: formatCurrency(Number(item.price) * item.quantity) })
      ] }, item.id)) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-1 border-t border-stone-200 pt-3 text-sm text-stone-600", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.subtotal) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsx("span", { children: "Delivery fee" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.deliveryFee) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsx("span", { children: "Tax" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.tax) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-base font-bold text-stone-900", children: [
          /* @__PURE__ */ jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.total) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-600", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 font-semibold text-stone-900", children: "Delivery details" }),
      /* @__PURE__ */ jsx("p", { children: order.customerName }),
      /* @__PURE__ */ jsx("p", { children: order.customerPhone }),
      /* @__PURE__ */ jsx("p", { children: order.deliveryAddressText }),
      /* @__PURE__ */ jsxs("p", { className: "mt-2 text-xs uppercase text-stone-400", children: [
        "Payment: ",
        order.paymentMethod,
        " · ",
        order.paymentStatus
      ] })
    ] }),
    order.status === "delivered" && /* @__PURE__ */ jsx(ReviewSection, { orderId: order.id })
  ] });
}
function ReviewSection({
  orderId
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const handleSubmit = async () => {
    if (rating === 0) {
      setError("Please select a rating.");
      setState("error");
      return;
    }
    setState("loading");
    const result = await submitReview({
      data: {
        orderId,
        rating,
        comment
      }
    });
    if ("error" in result) {
      setError(result.error || "");
      setState("error");
      return;
    }
    setState("success");
  };
  if (state === "success") {
    return /* @__PURE__ */ jsx("div", { className: "mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700", children: "Thanks for your feedback! Your review has been submitted." });
  }
  return /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsx("h2", { className: "mb-3 font-semibold text-stone-900", children: "Rate your order" }),
    /* @__PURE__ */ jsx(StarRating, { rating, onRate: setRating }),
    /* @__PURE__ */ jsx("textarea", { value: comment, onChange: (e) => setComment(e.target.value), placeholder: "Tell us about the food and delivery experience...", rows: 3, className: "mt-3 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" }),
    state === "error" && /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-rose-600", children: error }),
    /* @__PURE__ */ jsx("button", { onClick: handleSubmit, disabled: state === "loading", className: "mt-3 rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60", children: state === "loading" ? "Submitting..." : "Submit review" })
  ] });
}
export {
  OrderDetailPage as component
};
