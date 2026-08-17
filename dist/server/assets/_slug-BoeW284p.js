import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Leaf, Minus, Plus } from "lucide-react";
import { j as Route, c as useCart } from "./router-BWEm0JwK.js";
import { f as formatCurrency } from "./format-BaEQ7kcp.js";
import { S as StarRating } from "./StarRating-DqdluaKJ.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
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
function RestaurantPage() {
  const {
    restaurant,
    categories,
    items,
    reviews
  } = Route.useLoaderData();
  const {
    addItem,
    items: cartItems,
    restaurantId
  } = useCart();
  const [tab, setTab] = useState("menu");
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.review.rating, 0) / reviews.length : Number(restaurant.rating);
  return /* @__PURE__ */ jsxs("main", { children: [
    /* @__PURE__ */ jsx("div", { className: "h-52 w-full overflow-hidden bg-stone-200 sm:h-64", children: restaurant.imageUrl && /* @__PURE__ */ jsx("img", { src: restaurant.imageUrl, alt: restaurant.name, className: "h-full w-full object-cover" }) }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-4 py-6 sm:px-6", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: restaurant.name }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-stone-500", children: restaurant.description }),
      /* @__PURE__ */ jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-600", children: [
        /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700", children: [
          /* @__PURE__ */ jsx(StarRating, { rating: avgRating, size: 14 }),
          avgRating.toFixed(1),
          " (",
          reviews.length,
          ")"
        ] }),
        /* @__PURE__ */ jsx("span", { children: restaurant.cuisine }),
        /* @__PURE__ */ jsxs("span", { children: [
          formatCurrency(restaurant.deliveryFee ?? 0),
          " delivery fee"
        ] })
      ] }),
      restaurantId && restaurantId !== restaurant.id && cartItems.length > 0 && /* @__PURE__ */ jsx("p", { className: "mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700", children: "Adding items here will replace your current cart from another restaurant." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-6 flex gap-2 border-b border-stone-200", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => setTab("menu"), className: `border-b-2 px-3 py-2 text-sm font-semibold ${tab === "menu" ? "border-orange-600 text-orange-600" : "border-transparent text-stone-500"}`, children: "Menu" }),
        /* @__PURE__ */ jsxs("button", { onClick: () => setTab("reviews"), className: `border-b-2 px-3 py-2 text-sm font-semibold ${tab === "reviews" ? "border-orange-600 text-orange-600" : "border-transparent text-stone-500"}`, children: [
          "Reviews (",
          reviews.length,
          ")"
        ] })
      ] }),
      tab === "menu" ? /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-8", children: categories.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: "No menu categories yet", description: "This restaurant hasn't published its menu." }) : categories.map((category) => {
        const categoryItems = items.filter((i) => i.categoryId === category.id && i.isAvailable);
        if (categoryItems.length === 0) return null;
        return /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "mb-3 text-lg font-bold text-stone-900", children: category.name }),
          /* @__PURE__ */ jsx("div", { className: "space-y-3", children: categoryItems.map((item) => {
            const inCart = cartItems.find((c) => c.menuItemId === item.id);
            return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsx(Leaf, { size: 14, className: item.isVeg ? "text-emerald-600" : "text-rose-500" }),
                  /* @__PURE__ */ jsx("h3", { className: "font-semibold text-stone-900", children: item.name })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 line-clamp-2 text-sm text-stone-500", children: item.description }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm font-semibold text-stone-800", children: formatCurrency(item.price) })
              ] }),
              item.imageUrl && /* @__PURE__ */ jsx("img", { src: item.imageUrl, alt: item.name, className: "h-20 w-20 shrink-0 rounded-lg object-cover" }),
              inCart ? /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 rounded-full bg-orange-600 px-3 py-2 text-white", children: /* @__PURE__ */ jsx(QuantityControl, { restaurant, item, quantity: inCart.quantity }) }) : /* @__PURE__ */ jsx("button", { onClick: () => addItem({
                id: restaurant.id,
                name: restaurant.name,
                slug: restaurant.slug
              }, {
                menuItemId: item.id,
                name: item.name,
                price: Number(item.price),
                imageUrl: item.imageUrl ?? ""
              }), className: "shrink-0 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700", children: "Add" })
            ] }, item.id);
          }) })
        ] }, category.id);
      }) }) : /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-4", children: reviews.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: "No reviews yet", description: "Be the first to order and leave a review." }) : reviews.map(({
        review,
        customer
      }) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-stone-200 bg-white p-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: customer.name }),
          /* @__PURE__ */ jsx(StarRating, { rating: review.rating, size: 16 })
        ] }),
        review.comment && /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-stone-600", children: review.comment }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-stone-400", children: new Date(review.createdAt).toLocaleDateString() })
      ] }, review.id)) })
    ] }),
    cartItems.length > 0 && /* @__PURE__ */ jsx("div", { className: "fixed inset-x-0 bottom-4 z-30 flex justify-center px-4", children: /* @__PURE__ */ jsxs(Link, { to: "/cart", className: "flex w-full max-w-sm items-center justify-between rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-xl hover:bg-orange-700", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        cartItems.reduce((s, i) => s + i.quantity, 0),
        " items in cart"
      ] }),
      /* @__PURE__ */ jsx("span", { children: "View cart →" })
    ] }) })
  ] });
}
function QuantityControl({
  restaurant,
  item,
  quantity
}) {
  const {
    addItem,
    updateQuantity
  } = useCart();
  return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.id, quantity - 1), "aria-label": "Decrease quantity", children: /* @__PURE__ */ jsx(Minus, { size: 16 }) }),
    /* @__PURE__ */ jsx("span", { className: "w-4 text-center text-sm font-bold", children: quantity }),
    /* @__PURE__ */ jsx("button", { onClick: () => addItem(restaurant, {
      menuItemId: item.id,
      name: item.name,
      price: Number(item.price),
      imageUrl: item.imageUrl ?? ""
    }), "aria-label": "Increase quantity", children: /* @__PURE__ */ jsx(Plus, { size: 16 }) })
  ] });
}
export {
  RestaurantPage as component
};
