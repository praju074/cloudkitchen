import { jsxs, jsx } from "react/jsx-runtime";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import { z as Route } from "./router-BWEm0JwK.js";
import "@tanstack/react-router";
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
function AdminCustomersPage() {
  const {
    customers
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Customers" }),
    customers.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsx(EmptyState, { title: "No customers yet", description: "Registered customers will appear here." }) }) : /* @__PURE__ */ jsx("div", { className: "mt-5 overflow-x-auto rounded-2xl border border-stone-200 bg-white", children: /* @__PURE__ */ jsxs("table", { className: "w-full min-w-[480px] text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-stone-50 text-left text-xs uppercase text-stone-500", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Name" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Email" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Phone" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Joined" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-stone-100", children: customers.map((c) => /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 font-medium text-stone-800", children: c.name }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-stone-600", children: c.email }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-stone-600", children: c.phone || "—" }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-stone-500", children: new Date(c.createdAt).toLocaleDateString() })
      ] }, c.id)) })
    ] }) })
  ] });
}
export {
  AdminCustomersPage as component
};
