import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { m as Route, L as LineSkeleton, n as adminCreateRestaurant, o as adminGetCategories, q as adminGetMenuItems, r as adminCreateCategory, t as adminUpdateCategory, v as adminDeleteCategory, w as adminCreateMenuItem, x as adminUpdateMenuItem, y as adminDeleteMenuItem } from "./router-BWEm0JwK.js";
import { f as formatCurrency } from "./format-BaEQ7kcp.js";
import { E as EmptyState } from "./States-DKkUA3Ac.js";
import "@tanstack/react-router";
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
function AdminMenuPage() {
  const {
    restaurants: initialRestaurants
  } = Route.useLoaderData();
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [selectedId, setSelectedId] = useState(initialRestaurants[0]?.id ?? null);
  const [showNewRestaurant, setShowNewRestaurant] = useState(restaurants.length === 0);
  if (restaurants.length === 0) {
    return /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Menu & Categories" }),
      /* @__PURE__ */ jsx("div", { className: "mt-5", children: /* @__PURE__ */ jsx(EmptyState, { title: "No restaurants yet", description: "Create a restaurant to start building its menu." }) }),
      /* @__PURE__ */ jsx(NewRestaurantForm, { onCreated: (r) => {
        setRestaurants((prev) => [r, ...prev]);
        setSelectedId(r.id);
      } })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Menu & Categories" }),
      /* @__PURE__ */ jsx("button", { onClick: () => setShowNewRestaurant((s) => !s), className: "rounded-full border border-orange-200 px-4 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-50", children: showNewRestaurant ? "Cancel" : "+ New Restaurant" })
    ] }),
    showNewRestaurant && /* @__PURE__ */ jsx(NewRestaurantForm, { onCreated: (r) => {
      setRestaurants((prev) => [r, ...prev]);
      setSelectedId(r.id);
      setShowNewRestaurant(false);
    } }),
    /* @__PURE__ */ jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsx("select", { value: selectedId ?? "", onChange: (e) => setSelectedId(Number(e.target.value)), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm", children: restaurants.map((r) => /* @__PURE__ */ jsx("option", { value: r.id, children: r.name }, r.id)) }) }),
    selectedId && /* @__PURE__ */ jsx(RestaurantMenuEditor, { restaurantId: selectedId })
  ] });
}
function NewRestaurantForm({
  onCreated
}) {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const handleCreate = async () => {
    if (!name.trim()) return;
    setSaving(true);
    const restaurant = await adminCreateRestaurant({
      data: {
        name,
        cuisine,
        description
      }
    });
    setSaving(false);
    onCreated(restaurant);
    setName("");
    setCuisine("");
    setDescription("");
  };
  return /* @__PURE__ */ jsxs("div", { className: "mt-4 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-3", children: [
    /* @__PURE__ */ jsx("input", { placeholder: "Restaurant name", value: name, onChange: (e) => setName(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
    /* @__PURE__ */ jsx("input", { placeholder: "Cuisine", value: cuisine, onChange: (e) => setCuisine(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
    /* @__PURE__ */ jsx("input", { placeholder: "Description", value: description, onChange: (e) => setDescription(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
    /* @__PURE__ */ jsx("button", { onClick: handleCreate, disabled: saving, className: "rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60 sm:col-span-3", children: saving ? "Creating..." : "Create restaurant" })
  ] });
}
function RestaurantMenuEditor({
  restaurantId
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showItemForm, setShowItemForm] = useState(false);
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [cats, menu] = await Promise.all([adminGetCategories({
        data: {
          restaurantId
        }
      }), adminGetMenuItems({
        data: {
          restaurantId
        }
      })]);
      setCategories(cats);
      setItems(menu);
    } catch {
      setError("Failed to load menu data. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
    setShowCategoryForm(false);
    setShowItemForm(false);
  }, [restaurantId]);
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-3", children: Array.from({
      length: 3
    }).map((_, i) => /* @__PURE__ */ jsx("div", { className: "rounded-xl border border-stone-200 bg-white p-4", children: /* @__PURE__ */ jsx(LineSkeleton, { className: "h-4 w-1/3" }) }, i)) });
  }
  if (error) {
    return /* @__PURE__ */ jsxs("div", { className: "mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600", children: [
      error,
      " ",
      /* @__PURE__ */ jsx("button", { onClick: load, className: "font-semibold underline", children: "Retry" })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "mt-6 space-y-8", children: [
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-semibold text-stone-900", children: "Categories" }),
        /* @__PURE__ */ jsxs("button", { onClick: () => setShowCategoryForm((s) => !s), className: "flex items-center gap-1 text-sm font-medium text-orange-600 hover:underline", children: [
          /* @__PURE__ */ jsx(Plus, { size: 14 }),
          " Add Category"
        ] })
      ] }),
      showCategoryForm && /* @__PURE__ */ jsx(CategoryForm, { restaurantId, onSaved: (c) => {
        setCategories((prev) => [...prev, c]);
        setShowCategoryForm(false);
      } }),
      categories.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsx(EmptyState, { title: "No categories yet", description: "Add a category to organize the menu." }) }) : /* @__PURE__ */ jsx("div", { className: "mt-3 overflow-hidden rounded-xl border border-stone-200 bg-white", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsx("thead", { className: "bg-stone-50 text-left text-xs uppercase text-stone-500", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2", children: "Name" }),
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2", children: "Status" }),
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-stone-100", children: categories.map((c) => /* @__PURE__ */ jsx(CategoryRow, { category: c, onUpdated: (updated) => setCategories((prev) => prev.map((x) => x.id === updated.id ? updated : x)), onDeleted: (id) => setCategories((prev) => prev.filter((x) => x.id !== id)) }, c.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-semibold text-stone-900", children: "Food items" }),
        /* @__PURE__ */ jsxs("button", { onClick: () => setShowItemForm((s) => !s), className: "flex items-center gap-1 text-sm font-medium text-orange-600 hover:underline", children: [
          /* @__PURE__ */ jsx(Plus, { size: 14 }),
          " Add Food Item"
        ] })
      ] }),
      showItemForm && /* @__PURE__ */ jsx(ItemForm, { restaurantId, categories, onSaved: (item) => {
        setItems((prev) => [item, ...prev]);
        setShowItemForm(false);
      } }),
      items.length === 0 ? /* @__PURE__ */ jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsx(EmptyState, { title: "No food items yet", description: "Add your first food item to this restaurant." }) }) : /* @__PURE__ */ jsx("div", { className: "mt-3 overflow-x-auto rounded-xl border border-stone-200 bg-white", children: /* @__PURE__ */ jsxs("table", { className: "w-full min-w-[560px] text-sm", children: [
        /* @__PURE__ */ jsx("thead", { className: "bg-stone-50 text-left text-xs uppercase text-stone-500", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2", children: "Name" }),
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2", children: "Price" }),
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2", children: "Available" }),
          /* @__PURE__ */ jsx("th", { className: "px-4 py-2" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-stone-100", children: items.map((item) => /* @__PURE__ */ jsx(ItemRow, { item, onUpdated: (updated) => setItems((prev) => prev.map((x) => x.id === updated.id ? updated : x)), onDeleted: (id) => setItems((prev) => prev.filter((x) => x.id !== id)) }, item.id)) })
      ] }) })
    ] })
  ] });
}
function CategoryForm({
  restaurantId,
  onSaved
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const handleSave = async () => {
    setSaving(true);
    setError("");
    const result = await adminCreateCategory({
      data: {
        restaurantId,
        name,
        description
      }
    });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    onSaved(result.category);
    setName("");
    setDescription("");
  };
  return /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx("input", { placeholder: "Category name", value: name, onChange: (e) => setName(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Description (optional)", value: description, onChange: (e) => setDescription(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "text-sm text-rose-600", children: error }),
    /* @__PURE__ */ jsx("button", { onClick: handleSave, disabled: saving, className: "rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60", children: saving ? "Saving..." : "Save category" })
  ] });
}
function CategoryRow({
  category,
  onUpdated,
  onDeleted
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const handleSave = async () => {
    const result = await adminUpdateCategory({
      data: {
        id: category.id,
        name
      }
    });
    if ("category" in result && result.category) onUpdated(result.category);
    setEditing(false);
  };
  const handleToggle = async () => {
    const result = await adminUpdateCategory({
      data: {
        id: category.id,
        isActive: !category.isActive
      }
    });
    if ("category" in result && result.category) onUpdated(result.category);
  };
  const handleDelete = async () => {
    await adminDeleteCategory({
      data: {
        id: category.id
      }
    });
    onDeleted(category.id);
  };
  return /* @__PURE__ */ jsxs("tr", { children: [
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: editing ? /* @__PURE__ */ jsx("input", { value: name, onChange: (e) => setName(e.target.value), className: "rounded border border-stone-300 px-2 py-1 text-sm" }) : /* @__PURE__ */ jsx("span", { className: "font-medium text-stone-800", children: category.name }) }),
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsx("button", { onClick: handleToggle, className: `rounded-full px-2 py-0.5 text-xs font-medium ${category.isActive ? "bg-emerald-100 text-emerald-700" : "bg-stone-200 text-stone-600"}`, children: category.isActive ? "Active" : "Disabled" }) }),
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2 text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
      editing ? /* @__PURE__ */ jsx("button", { onClick: handleSave, className: "text-xs font-semibold text-orange-600", children: "Save" }) : /* @__PURE__ */ jsx("button", { onClick: () => setEditing(true), className: "text-stone-400 hover:text-orange-600", children: /* @__PURE__ */ jsx(Pencil, { size: 15 }) }),
      confirmDelete ? /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 text-xs", children: [
        /* @__PURE__ */ jsx("button", { onClick: handleDelete, className: "font-semibold text-rose-600", children: "Confirm" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setConfirmDelete(false), className: "text-stone-400", children: "Cancel" })
      ] }) : /* @__PURE__ */ jsx("button", { onClick: () => setConfirmDelete(true), className: "text-stone-400 hover:text-rose-600", children: /* @__PURE__ */ jsx(Trash2, { size: 15 }) })
    ] }) })
  ] });
}
function ItemForm({
  restaurantId,
  categories,
  onSaved
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const handleSave = async () => {
    setSaving(true);
    setError("");
    const result = await adminCreateMenuItem({
      data: {
        restaurantId,
        categoryId: categoryId ? Number(categoryId) : null,
        name,
        description,
        price: Number(price)
      }
    });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    onSaved(result.item);
    setName("");
    setPrice("");
    setDescription("");
  };
  return /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx("input", { placeholder: "Food name", value: name, onChange: (e) => setName(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsx("input", { placeholder: "Price", type: "number", step: "0.01", value: price, onChange: (e) => setPrice(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" }),
      /* @__PURE__ */ jsxs("select", { value: categoryId, onChange: (e) => setCategoryId(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm", children: [
        /* @__PURE__ */ jsx("option", { value: "", children: "No category" }),
        categories.map((c) => /* @__PURE__ */ jsx("option", { value: c.id, children: c.name }, c.id))
      ] }),
      /* @__PURE__ */ jsx("input", { placeholder: "Description", value: description, onChange: (e) => setDescription(e.target.value), className: "rounded-lg border border-stone-300 px-3 py-2 text-sm" })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "text-sm text-rose-600", children: error }),
    /* @__PURE__ */ jsx("button", { onClick: handleSave, disabled: saving, className: "rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60", children: saving ? "Saving..." : "Save food item" })
  ] });
}
function ItemRow({
  item,
  onUpdated,
  onDeleted
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const handleToggleAvailable = async () => {
    const result = await adminUpdateMenuItem({
      data: {
        id: item.id,
        isAvailable: !item.isAvailable
      }
    });
    if ("item" in result && result.item) onUpdated(result.item);
  };
  const handleDelete = async () => {
    await adminDeleteMenuItem({
      data: {
        id: item.id
      }
    });
    onDeleted(item.id);
  };
  return /* @__PURE__ */ jsxs("tr", { children: [
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2 font-medium text-stone-800", children: item.name }),
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2 text-stone-700", children: formatCurrency(item.price) }),
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsx("button", { onClick: handleToggleAvailable, className: `rounded-full px-2 py-0.5 text-xs font-medium ${item.isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-stone-200 text-stone-600"}`, children: item.isAvailable ? "Available" : "Unavailable" }) }),
    /* @__PURE__ */ jsx("td", { className: "px-4 py-2 text-right", children: confirmDelete ? /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-end gap-2 text-xs", children: [
      /* @__PURE__ */ jsx("button", { onClick: handleDelete, className: "font-semibold text-rose-600", children: "Confirm" }),
      /* @__PURE__ */ jsx("button", { onClick: () => setConfirmDelete(false), className: "text-stone-400", children: "Cancel" })
    ] }) : /* @__PURE__ */ jsx("button", { onClick: () => setConfirmDelete(true), className: "text-stone-400 hover:text-rose-600", children: /* @__PURE__ */ jsx(Trash2, { size: 15 }) }) })
  ] });
}
export {
  AdminMenuPage as component
};
