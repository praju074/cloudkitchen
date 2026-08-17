import { jsxs, jsx } from "react/jsx-runtime";
import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { B as Route, C as adminUpdateOrderStatus } from "./router-BWEm0JwK.js";
import { s as statusLabel, a as statusColor, f as formatCurrency } from "./format-BaEQ7kcp.js";
import "lucide-react";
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
const NEXT_ACTIONS = {
  placed: [{
    label: "Accept",
    status: "accepted",
    tone: "bg-emerald-600 hover:bg-emerald-700"
  }, {
    label: "Reject",
    status: "rejected",
    tone: "bg-rose-600 hover:bg-rose-700"
  }],
  accepted: [{
    label: "Mark Preparing",
    status: "preparing",
    tone: "bg-orange-600 hover:bg-orange-700"
  }, {
    label: "Cancel",
    status: "cancelled",
    tone: "bg-rose-600 hover:bg-rose-700"
  }],
  preparing: [{
    label: "Mark Ready",
    status: "ready",
    tone: "bg-orange-600 hover:bg-orange-700"
  }],
  ready: [{
    label: "Mark Out for Delivery",
    status: "out_for_delivery",
    tone: "bg-orange-600 hover:bg-orange-700"
  }],
  out_for_delivery: [{
    label: "Mark Delivered",
    status: "delivered",
    tone: "bg-emerald-600 hover:bg-emerald-700"
  }]
};
function AdminOrderDetailPage() {
  const {
    order,
    restaurant,
    customer,
    items
  } = Route.useLoaderData();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const handleUpdate = async (status) => {
    setUpdating(true);
    setError("");
    const result = await adminUpdateOrderStatus({
      data: {
        id: order.id,
        status
      }
    });
    setUpdating(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    await router.invalidate();
  };
  const actions = NEXT_ACTIONS[order.status] ?? [];
  return /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold text-stone-900", children: [
        "Order #",
        order.id
      ] }),
      /* @__PURE__ */ jsx("span", { className: `rounded-full border px-3 py-1 text-sm font-medium ${statusColor(order.status)}`, children: statusLabel(order.status) })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-stone-500", children: restaurant?.name }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-stone-200 bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx("h2", { className: "mb-2 font-semibold text-stone-900", children: "Order information" }),
        /* @__PURE__ */ jsxs("p", { className: "text-stone-600", children: [
          "Placed: ",
          new Date(order.createdAt).toLocaleString()
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-stone-600", children: [
          "Payment method: ",
          order.paymentMethod
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-stone-600", children: [
          "Payment status: ",
          order.paymentStatus
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-stone-200 bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx("h2", { className: "mb-2 font-semibold text-stone-900", children: "Customer information" }),
        /* @__PURE__ */ jsx("p", { className: "text-stone-600", children: customer?.name }),
        /* @__PURE__ */ jsx("p", { className: "text-stone-600", children: order.customerPhone || customer?.phone }),
        /* @__PURE__ */ jsx("p", { className: "text-stone-600", children: order.deliveryAddressText })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-4 rounded-2xl border border-stone-200 bg-white p-4", children: [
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
          /* @__PURE__ */ jsx("span", { children: "Delivery charge" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.deliveryFee) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsx("span", { children: "Discount" }),
          /* @__PURE__ */ jsxs("span", { children: [
            "-",
            formatCurrency(order.discount)
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
          /* @__PURE__ */ jsx("span", { children: "Tax" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.tax) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-base font-bold text-stone-900", children: [
          /* @__PURE__ */ jsx("span", { children: "Final total" }),
          /* @__PURE__ */ jsx("span", { children: formatCurrency(order.total) })
        ] })
      ] })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600", children: error }),
    actions.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-wrap gap-3", children: actions.map((action) => /* @__PURE__ */ jsx("button", { onClick: () => handleUpdate(action.status), disabled: updating, className: `rounded-full px-5 py-2 text-sm font-semibold text-white disabled:opacity-60 ${action.tone}`, children: updating ? "Updating..." : action.label }, action.status)) })
  ] });
}
export {
  AdminOrderDetailPage as component
};
