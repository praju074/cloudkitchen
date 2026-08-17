import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import { c as useCart } from "./router-BWEm0JwK.js";
import { f as formatCurrency } from "./format-BaEQ7kcp.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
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
function CartPage() {
  const {
    items,
    restaurantName,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal
  } = useCart();
  if (items.length === 0) {
    return /* @__PURE__ */ jsx("main", { className: "mx-auto max-w-2xl px-4 py-16 sm:px-6", children: /* @__PURE__ */ jsx(EmptyState, { icon: /* @__PURE__ */ jsx(ShoppingBag, { size: 40 }), title: "Your cart is empty", description: "Browse restaurants and add some delicious food to get started.", action: /* @__PURE__ */ jsx(Link, { to: "/", className: "rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700", children: "Browse restaurants" }) }) });
  }
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-2xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Your Cart" }),
      /* @__PURE__ */ jsx("button", { onClick: clearCart, className: "text-sm font-medium text-stone-500 hover:text-rose-600", children: "Clear cart" })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-stone-500", children: [
      "Ordering from ",
      restaurantName
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-3", children: items.map((item) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: item.name }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-stone-500", children: formatCurrency(item.price) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-full bg-stone-100 px-3 py-1.5", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.menuItemId, item.quantity - 1), "aria-label": "Decrease", children: /* @__PURE__ */ jsx(Minus, { size: 14 }) }),
        /* @__PURE__ */ jsx("span", { className: "w-4 text-center text-sm font-bold", children: item.quantity }),
        /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.menuItemId, item.quantity + 1), "aria-label": "Increase", children: /* @__PURE__ */ jsx(Plus, { size: 14 }) })
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: () => removeItem(item.menuItemId), "aria-label": "Remove", className: "text-stone-400 hover:text-rose-600", children: /* @__PURE__ */ jsx(Trash2, { size: 18 }) })
    ] }, item.menuItemId)) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-sm text-stone-600", children: [
        /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
        /* @__PURE__ */ jsx("span", { className: "font-semibold text-stone-900", children: formatCurrency(subtotal) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-stone-400", children: "Delivery fee and tax calculated at checkout." })
    ] }),
    /* @__PURE__ */ jsx(Link, { to: "/checkout", className: "mt-6 block w-full rounded-full bg-orange-600 py-3 text-center text-sm font-semibold text-white hover:bg-orange-700", children: "Proceed to checkout" })
  ] });
}
export {
  CartPage as component
};
