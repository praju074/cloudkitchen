import { jsxs, jsx } from "react/jsx-runtime";
import { ClipboardList, DollarSign, Users, UtensilsCrossed } from "lucide-react";
import { f as formatCurrency, s as statusLabel, a as statusColor } from "./format-BaEQ7kcp.js";
import { i as Route } from "./router-BWEm0JwK.js";
import "@tanstack/react-router";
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
function AdminDashboard() {
  const {
    data
  } = Route.useLoaderData();
  const stats = [{
    label: "Total Orders",
    value: data.totalOrders,
    icon: ClipboardList,
    color: "text-orange-600 bg-orange-50"
  }, {
    label: "Revenue (Delivered)",
    value: formatCurrency(data.totalRevenue),
    icon: DollarSign,
    color: "text-emerald-600 bg-emerald-50"
  }, {
    label: "Customers",
    value: data.totalCustomers,
    icon: Users,
    color: "text-blue-600 bg-blue-50"
  }, {
    label: "Restaurants",
    value: data.totalRestaurants,
    icon: UtensilsCrossed,
    color: "text-purple-600 bg-purple-50"
  }];
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Dashboard" }),
    /* @__PURE__ */ jsx("div", { className: "mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4", children: stats.map((stat) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsx("div", { className: `inline-flex rounded-lg p-2 ${stat.color}`, children: /* @__PURE__ */ jsx(stat.icon, { size: 18 }) }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-2xl font-bold text-stone-900", children: stat.value }),
      /* @__PURE__ */ jsx("p", { className: "text-xs text-stone-500", children: stat.label })
    ] }, stat.label)) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-2xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-3 font-semibold text-stone-900", children: "Orders by status" }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: Object.entries(data.statusCounts).map(([status, count]) => /* @__PURE__ */ jsxs("span", { className: `rounded-full border px-3 py-1 text-sm font-medium ${statusColor(status)}`, children: [
        statusLabel(status),
        ": ",
        count
      ] }, status)) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-2xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-3 font-semibold text-stone-900", children: "Recent orders" }),
      data.recentOrders.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-stone-500", children: "No orders yet." }) : /* @__PURE__ */ jsx("div", { className: "divide-y divide-stone-100", children: data.recentOrders.map((order) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between py-2 text-sm", children: [
        /* @__PURE__ */ jsxs("span", { className: "text-stone-700", children: [
          "Order #",
          order.id
        ] }),
        /* @__PURE__ */ jsx("span", { className: "font-medium text-stone-900", children: formatCurrency(order.total) }),
        /* @__PURE__ */ jsx("span", { className: `rounded-full border px-2 py-0.5 text-xs ${statusColor(order.status)}`, children: statusLabel(order.status) })
      ] }, order.id)) })
    ] })
  ] });
}
export {
  AdminDashboard as component
};
