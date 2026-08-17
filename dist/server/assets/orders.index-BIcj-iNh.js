import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { f as formatCurrency, s as statusLabel, a as statusColor } from "./format-BaEQ7kcp.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import { A as Route } from "./router-BWEm0JwK.js";
import "lucide-react";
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
function AdminOrdersPage() {
  const {
    orders
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Orders" }),
    orders.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsx(EmptyState, { title: "No orders yet", description: "Orders placed by customers will appear here." }) }) : /* @__PURE__ */ jsx("div", { className: "mt-5 overflow-x-auto rounded-2xl border border-stone-200 bg-white", children: /* @__PURE__ */ jsxs("table", { className: "w-full min-w-[640px] text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "border-b border-stone-200 bg-stone-50 text-left text-xs uppercase text-stone-500", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Order" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Restaurant" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Total" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Status" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Placed" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-stone-100", children: orders.map(({
        order,
        restaurant
      }) => /* @__PURE__ */ jsxs("tr", { className: "hover:bg-stone-50", children: [
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs(Link, { to: "/admin/orders/$orderId", params: {
          orderId: String(order.id)
        }, className: "font-semibold text-orange-600 hover:underline", children: [
          "#",
          order.id
        ] }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-stone-700", children: restaurant.name }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 font-medium text-stone-900", children: formatCurrency(order.total) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx("span", { className: `rounded-full border px-2 py-0.5 text-xs font-medium ${statusColor(order.status)}`, children: statusLabel(order.status) }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-stone-500", children: new Date(order.createdAt).toLocaleString() })
      ] }, order.id)) })
    ] }) })
  ] });
}
export {
  AdminOrdersPage as component
};
