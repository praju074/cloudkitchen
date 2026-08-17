import { jsx, jsxs } from "react/jsx-runtime";
import { useRouter, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { b as Route, c as useCart, g as getRestaurantBySlug, p as placeOrder, a as addAddress } from "./router-BWEm0JwK.js";
import { f as formatCurrency } from "./format-BaEQ7kcp.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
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
function CheckoutPage() {
  const {
    addresses
  } = Route.useLoaderData();
  const router = useRouter();
  const navigate = useNavigate();
  const {
    items,
    restaurantId,
    restaurantSlug,
    restaurantName,
    subtotal,
    clearCart
  } = useCart();
  const [addressList, setAddressList] = useState(addresses);
  const [selectedAddressId, setSelectedAddressId] = useState(addresses.find((a) => a.isDefault)?.id ?? addresses[0]?.id ?? null);
  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(2.99);
  useEffect(() => {
    if (restaurantSlug) {
      getRestaurantBySlug({
        data: {
          slug: restaurantSlug
        }
      }).then((data) => {
        if (data) setDeliveryFee(Number(data.restaurant.deliveryFee ?? 2.99));
      });
    }
  }, [restaurantSlug]);
  if (items.length === 0 || !restaurantId) {
    return /* @__PURE__ */ jsx("main", { className: "mx-auto max-w-2xl px-4 py-16 sm:px-6", children: /* @__PURE__ */ jsx(EmptyState, { title: "Your cart is empty", description: "Add items to your cart before checking out." }) });
  }
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = subtotal + tax + deliveryFee;
  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      setError("Please select or add a delivery address.");
      return;
    }
    setPlacing(true);
    setError("");
    const result = await placeOrder({
      data: {
        restaurantId,
        addressId: selectedAddressId,
        items: items.map((i) => ({
          menuItemId: i.menuItemId,
          name: i.name,
          price: i.price,
          quantity: i.quantity
        })),
        deliveryFee,
        paymentMethod
      }
    });
    setPlacing(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    clearCart();
    await router.invalidate();
    navigate({
      to: "/orders/$orderId",
      params: {
        orderId: String(result.orderId)
      }
    });
  };
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-2xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Checkout" }),
    /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-stone-500", children: [
      "Ordering from ",
      restaurantName
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-semibold text-stone-900", children: "Delivery address" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setShowForm((s) => !s), className: "text-sm font-medium text-orange-600 hover:underline", children: showForm ? "Cancel" : "+ Add Address" })
      ] }),
      showForm && /* @__PURE__ */ jsx(AddressForm, { onSaved: (address) => {
        setAddressList((prev) => [address, ...prev]);
        setSelectedAddressId(address.id);
        setShowForm(false);
      } }),
      /* @__PURE__ */ jsx("div", { className: "mt-3 space-y-2", children: addressList.map((address) => /* @__PURE__ */ jsxs("label", { className: `flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm ${selectedAddressId === address.id ? "border-orange-500 bg-orange-50" : "border-stone-200 bg-white"}`, children: [
        /* @__PURE__ */ jsx("input", { type: "radio", name: "address", checked: selectedAddressId === address.id, onChange: () => setSelectedAddressId(address.id), className: "mt-1" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-900", children: address.label }),
          /* @__PURE__ */ jsxs("p", { className: "text-stone-600", children: [
            address.line1,
            address.line2 ? `, ${address.line2}` : "",
            ", ",
            address.city,
            ", ",
            address.state,
            " ",
            address.postalCode
          ] })
        ] })
      ] }, address.id)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-semibold text-stone-900", children: "Payment method" }),
      /* @__PURE__ */ jsx("div", { className: "mt-2 flex gap-3", children: ["cod", "card"].map((method) => /* @__PURE__ */ jsx("button", { onClick: () => setPaymentMethod(method), className: `rounded-full border px-4 py-2 text-sm font-medium ${paymentMethod === method ? "border-orange-500 bg-orange-50 text-orange-700" : "border-stone-200 text-stone-600"}`, children: method === "cod" ? "Cash on Delivery" : "Card" }, method)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-6 rounded-xl border border-stone-200 bg-white p-4 text-sm", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-stone-600", children: [
        /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
        /* @__PURE__ */ jsx("span", { children: formatCurrency(subtotal) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-1 flex justify-between text-stone-600", children: [
        /* @__PURE__ */ jsx("span", { children: "Delivery fee" }),
        /* @__PURE__ */ jsx("span", { children: formatCurrency(deliveryFee) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-1 flex justify-between text-stone-600", children: [
        /* @__PURE__ */ jsx("span", { children: "Tax" }),
        /* @__PURE__ */ jsx("span", { children: formatCurrency(tax) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-2 flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900", children: [
        /* @__PURE__ */ jsx("span", { children: "Total" }),
        /* @__PURE__ */ jsx("span", { children: formatCurrency(total) })
      ] })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "mt-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600", children: error }),
    /* @__PURE__ */ jsx("button", { onClick: handlePlaceOrder, disabled: placing, className: "mt-6 w-full rounded-full bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60", children: placing ? "Placing order..." : `Place order · ${formatCurrency(total)}` })
  ] });
}
function AddressForm({
  onSaved
}) {
  const [form, setForm] = useState({
    label: "Home",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    phone: ""
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const handleSave = async () => {
    setSaving(true);
    setError("");
    const result = await addAddress({
      data: {
        ...form,
        isDefault: false
      }
    });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    onSaved(result.address);
  };
  return /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-3 rounded-xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsx("input", { placeholder: "Label (e.g. Home)", value: form.label, onChange: (e) => setForm({
        ...form,
        label: e.target.value
      }), className: "col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Phone", value: form.phone, onChange: (e) => setForm({
        ...form,
        phone: e.target.value
      }), className: "col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Address line 1", value: form.line1, onChange: (e) => setForm({
        ...form,
        line1: e.target.value
      }), className: "col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Address line 2 (optional)", value: form.line2, onChange: (e) => setForm({
        ...form,
        line2: e.target.value
      }), className: "col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "City", value: form.city, onChange: (e) => setForm({
        ...form,
        city: e.target.value
      }), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "State", value: form.state, onChange: (e) => setForm({
        ...form,
        state: e.target.value
      }), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Postal code", value: form.postalCode, onChange: (e) => setForm({
        ...form,
        postalCode: e.target.value
      }), className: "col-span-2 rounded-lg border border-stone-300 px-3 py-2 text-sm sm:col-span-1" })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "text-sm text-rose-600", children: error }),
    /* @__PURE__ */ jsx("button", { onClick: handleSave, disabled: saving, className: "w-full rounded-full bg-stone-900 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60", children: saving ? "Saving..." : "Save address" })
  ] });
}
export {
  CheckoutPage as component
};
