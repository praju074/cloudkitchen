import { jsxs, jsx } from "react/jsx-runtime";
import { S as StarRating } from "./StarRating-DqdluaKJ.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import { l as Route } from "./router-BWEm0JwK.js";
import "lucide-react";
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
function AdminReviewsPage() {
  const {
    reviews
  } = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Customer Reviews" }),
    reviews.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsx(EmptyState, { title: "No reviews yet", description: "Customer reviews for delivered orders will appear here." }) }) : /* @__PURE__ */ jsx("div", { className: "mt-5 space-y-3", children: reviews.map(({
      review,
      customer,
      order,
      restaurant
    }) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: customer.name }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-stone-500", children: [
            restaurant.name,
            " · Order #",
            order.id
          ] })
        ] }),
        /* @__PURE__ */ jsx(StarRating, { rating: review.rating, size: 16 })
      ] }),
      review.comment && /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-stone-600", children: review.comment }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-stone-400", children: new Date(review.createdAt).toLocaleString() })
    ] }, review.id)) })
  ] });
}
export {
  AdminReviewsPage as component
};
