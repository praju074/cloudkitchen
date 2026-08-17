import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { f as formatCurrency, s as statusLabel, a as statusColor } from "./format-BaEQ7kcp.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import { PackageSearch } from "lucide-react";
import { h as Route } from "./router-BWEm0JwK.js";
import "react";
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
function OrdersPage() {
  const {
    orders
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-3xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Order History" }),
    orders.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(EmptyState, { icon: /* @__PURE__ */ jsx(PackageSearch, { size: 36 }), title: "No orders yet", description: "Once you place an order, it will show up here.", action: /* @__PURE__ */ jsx(Link, { to: "/", className: "rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700", children: "Browse restaurants" }) }) }) : /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-3", children: orders.map(({
      order,
      restaurant
    }) => /* @__PURE__ */ jsxs(Link, { to: "/orders/$orderId", params: {
      orderId: String(order.id)
    }, className: "flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4 hover:border-orange-300", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: restaurant.name }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-stone-500", children: [
          "Order #",
          order.id,
          " · ",
          new Date(order.createdAt).toLocaleDateString()
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
        /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: formatCurrency(order.total) }),
        /* @__PURE__ */ jsx("span", { className: `mt-1 inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${statusColor(order.status)}`, children: statusLabel(order.status) })
      ] })
    ] }, order.id)) })
  ] });
}
export {
  OrdersPage as component
};
