import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Star, Truck } from "lucide-react";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import { f as formatCurrency } from "./format-BaEQ7kcp.js";
import { f as Route } from "./router-BWEm0JwK.js";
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
function HomePage() {
  const {
    restaurants
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("main", { children: [
    /* @__PURE__ */ jsx("section", { className: "border-b border-orange-100 bg-gradient-to-b from-orange-50 to-stone-50", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 py-14 sm:px-6", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold uppercase tracking-wide text-orange-600", children: "Cloud Kitchen & Local Restaurants" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-2 max-w-xl text-3xl font-bold text-stone-900 sm:text-4xl", children: "Great food, delivered fast from kitchens near you." }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-lg text-stone-600", children: "Browse menus, place an order in a few taps, and track it from the kitchen to your door." })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 py-10 sm:px-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-5 text-xl font-bold text-stone-900", children: "Restaurants near you" }),
      restaurants.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: "No restaurants available", description: "Please check back soon — new kitchens are joining CloudCraves." }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3", children: restaurants.map((r) => /* @__PURE__ */ jsxs(Link, { to: "/restaurants/$slug", params: {
        slug: r.slug
      }, className: "group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg", children: [
        /* @__PURE__ */ jsx("div", { className: "h-40 w-full overflow-hidden bg-stone-100", children: r.imageUrl && /* @__PURE__ */ jsx("img", { src: r.imageUrl, alt: r.name, className: "h-full w-full object-cover transition group-hover:scale-105" }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsx("h3", { className: "font-semibold text-stone-900", children: r.name }),
            /* @__PURE__ */ jsxs("span", { className: "flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700", children: [
              /* @__PURE__ */ jsx(Star, { size: 12, className: "fill-emerald-600 text-emerald-600" }),
              Number(r.rating).toFixed(1)
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 line-clamp-2 text-sm text-stone-500", children: r.description }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center justify-between text-xs text-stone-500", children: [
            /* @__PURE__ */ jsx("span", { children: r.cuisine }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx(Truck, { size: 13 }),
              formatCurrency(r.deliveryFee ?? 0),
              " delivery"
            ] })
          ] })
        ] })
      ] }, r.id)) })
    ] })
  ] });
}
export {
  HomePage as component
};
