import { jsxs, jsx } from "react/jsx-runtime";
import { useLocation, Link, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, ClipboardList, UtensilsCrossed, Star, Users, ArrowLeft } from "lucide-react";
import { e as Route } from "./router-BWEm0JwK.js";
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
const NAV = [{
  to: "/admin",
  label: "Dashboard",
  icon: LayoutDashboard,
  exact: true
}, {
  to: "/admin/orders",
  label: "Orders",
  icon: ClipboardList
}, {
  to: "/admin/menu",
  label: "Menu & Categories",
  icon: UtensilsCrossed
}, {
  to: "/admin/reviews",
  label: "Reviews",
  icon: Star
}, {
  to: "/admin/customers",
  label: "Customers",
  icon: Users
}];
function AdminLayout() {
  const location = useLocation();
  const {
    adminUser
  } = Route.useRouteContext();
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6", children: [
    /* @__PURE__ */ jsx("aside", { className: "hidden w-56 shrink-0 md:block", children: /* @__PURE__ */ jsxs("div", { className: "sticky top-20 rounded-2xl border border-stone-200 bg-white p-3", children: [
      /* @__PURE__ */ jsx("p", { className: "px-2 py-2 text-xs font-semibold uppercase tracking-wide text-stone-400", children: "Admin Portal" }),
      /* @__PURE__ */ jsx("nav", { className: "space-y-1", children: NAV.map((item) => {
        const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);
        return /* @__PURE__ */ jsxs(Link, { to: item.to, className: `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-orange-50 text-orange-700" : "text-stone-600 hover:bg-stone-50"}`, children: [
          /* @__PURE__ */ jsx(item.icon, { size: 17 }),
          item.label
        ] }, item.to);
      }) }),
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-500 hover:bg-stone-50", children: [
        /* @__PURE__ */ jsx(ArrowLeft, { size: 16 }),
        "Back to site"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-4 flex items-center justify-between md:hidden", children: /* @__PURE__ */ jsx("div", { className: "flex gap-2 overflow-x-auto", children: NAV.map((item) => /* @__PURE__ */ jsx(Link, { to: item.to, className: "shrink-0 rounded-full border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600", activeProps: {
        className: "shrink-0 rounded-full border border-orange-500 bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-700"
      }, children: item.label }, item.to)) }) }),
      /* @__PURE__ */ jsxs("p", { className: "mb-4 text-sm text-stone-500", children: [
        "Signed in as ",
        adminUser.name
      ] }),
      /* @__PURE__ */ jsx(Outlet, {})
    ] })
  ] });
}
export {
  AdminLayout as component
};
