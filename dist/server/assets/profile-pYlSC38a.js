import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, MapPin, Trash2 } from "lucide-react";
import { R as Route, u as useAuth, a as addAddress, d as deleteAddress } from "./router-BWEm0JwK.js";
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
function ProfilePage() {
  const {
    profileUser
  } = Route.useRouteContext();
  const {
    addresses: initial
  } = Route.useLoaderData();
  const {
    logout
  } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();
  const [addresses, setAddresses] = useState(initial);
  const [showForm, setShowForm] = useState(false);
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
  const handleAdd = async () => {
    setSaving(true);
    setError("");
    const result = await addAddress({
      data: {
        ...form,
        isDefault: addresses.length === 0
      }
    });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    setAddresses((prev) => [result.address, ...prev]);
    setShowForm(false);
    setForm({
      label: "Home",
      line1: "",
      line2: "",
      city: "",
      state: "",
      postalCode: "",
      phone: ""
    });
  };
  const handleDelete = async (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    await deleteAddress({
      data: {
        id
      }
    });
  };
  const handleLogout = async () => {
    await logout();
    await router.invalidate();
    navigate({
      to: "/"
    });
  };
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-2xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "My Profile" }),
        /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-stone-500", children: [
          profileUser.name,
          " · ",
          profileUser.email
        ] })
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: handleLogout, className: "flex items-center gap-1.5 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50", children: [
        /* @__PURE__ */ jsx(LogOut, { size: 16 }),
        "Logout"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-semibold text-stone-900", children: "Saved addresses" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setShowForm((s) => !s), className: "text-sm font-medium text-orange-600 hover:underline", children: showForm ? "Cancel" : "+ Add Address" })
      ] }),
      showForm && /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-3 rounded-xl border border-stone-200 bg-white p-4", children: [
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
        /* @__PURE__ */ jsx("button", { onClick: handleAdd, disabled: saving, className: "w-full rounded-full bg-stone-900 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60", children: saving ? "Saving..." : "Save address" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-3 space-y-2", children: addresses.length === 0 && !showForm ? /* @__PURE__ */ jsx(EmptyState, { icon: /* @__PURE__ */ jsx(MapPin, { size: 32 }), title: "No saved addresses", description: "Add an address to speed up checkout." }) : addresses.map((address) => /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("p", { className: "font-semibold text-stone-900", children: [
            address.label,
            " ",
            address.isDefault && /* @__PURE__ */ jsx("span", { className: "text-xs font-normal text-emerald-600", children: "(default)" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-stone-600", children: [
            address.line1,
            address.line2 ? `, ${address.line2}` : "",
            ", ",
            address.city,
            ", ",
            address.state,
            " ",
            address.postalCode
          ] })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => handleDelete(address.id), className: "text-stone-400 hover:text-rose-600", children: /* @__PURE__ */ jsx(Trash2, { size: 18 }) })
      ] }, address.id)) })
    ] })
  ] });
}
export {
  ProfilePage as component
};
