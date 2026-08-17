import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  adminGetRestaurants,
  adminCreateRestaurant,
  adminGetCategories,
  adminCreateCategory,
  adminUpdateCategory,
  adminDeleteCategory,
  adminGetMenuItems,
  adminCreateMenuItem,
  adminUpdateMenuItem,
  adminDeleteMenuItem,
} from "../../server/catalog.functions";
import { formatCurrency } from "../../lib/format";
import { EmptyState } from "../../components/States";
import { LineSkeleton } from "../../components/Skeleton";

export const Route = createFileRoute("/admin/menu")({
  loader: async () => ({ restaurants: await adminGetRestaurants() }),
  component: AdminMenuPage,
});

function AdminMenuPage() {
  const { restaurants: initialRestaurants } = Route.useLoaderData();
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [selectedId, setSelectedId] = useState<number | null>(initialRestaurants[0]?.id ?? null);
  const [showNewRestaurant, setShowNewRestaurant] = useState(restaurants.length === 0);

  if (restaurants.length === 0) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Menu &amp; Categories</h1>
        <div className="mt-5">
          <EmptyState title="No restaurants yet" description="Create a restaurant to start building its menu." />
        </div>
        <NewRestaurantForm
          onCreated={(r) => {
            setRestaurants((prev) => [r, ...prev]);
            setSelectedId(r.id);
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-900">Menu &amp; Categories</h1>
        <button
          onClick={() => setShowNewRestaurant((s) => !s)}
          className="rounded-full border border-orange-200 px-4 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-50"
        >
          {showNewRestaurant ? "Cancel" : "+ New Restaurant"}
        </button>
      </div>

      {showNewRestaurant && (
        <NewRestaurantForm
          onCreated={(r) => {
            setRestaurants((prev) => [r, ...prev]);
            setSelectedId(r.id);
            setShowNewRestaurant(false);
          }}
        />
      )}

      <div className="mt-4">
        <select
          value={selectedId ?? ""}
          onChange={(e) => setSelectedId(Number(e.target.value))}
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
        >
          {restaurants.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {selectedId && <RestaurantMenuEditor restaurantId={selectedId} />}
    </div>
  );
}

function NewRestaurantForm({ onCreated }: { onCreated: (r: any) => void }) {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setSaving(true);
    const restaurant = await adminCreateRestaurant({ data: { name, cuisine, description } });
    setSaving(false);
    onCreated(restaurant);
    setName("");
    setCuisine("");
    setDescription("");
  };

  return (
    <div className="mt-4 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-3">
      <input placeholder="Restaurant name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      <input placeholder="Cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      <button
        onClick={handleCreate}
        disabled={saving}
        className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-60 sm:col-span-3"
      >
        {saving ? "Creating..." : "Create restaurant"}
      </button>
    </div>
  );
}

function RestaurantMenuEditor({ restaurantId }: { restaurantId: number }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showItemForm, setShowItemForm] = useState(false);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const [cats, menu] = await Promise.all([
        adminGetCategories({ data: { restaurantId } }),
        adminGetMenuItems({ data: { restaurantId } }),
      ]);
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
    return (
      <div className="mt-6 space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-stone-200 bg-white p-4">
            <LineSkeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
        {error}{" "}
        <button onClick={load} className="font-semibold underline">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-8">
      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-stone-900">Categories</h2>
          <button onClick={() => setShowCategoryForm((s) => !s)} className="flex items-center gap-1 text-sm font-medium text-orange-600 hover:underline">
            <Plus size={14} /> Add Category
          </button>
        </div>
        {showCategoryForm && (
          <CategoryForm
            restaurantId={restaurantId}
            onSaved={(c) => {
              setCategories((prev) => [...prev, c]);
              setShowCategoryForm(false);
            }}
          />
        )}
        {categories.length === 0 ? (
          <div className="mt-3">
            <EmptyState title="No categories yet" description="Add a category to organize the menu." />
          </div>
        ) : (
          <div className="mt-3 overflow-hidden rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-left text-xs uppercase text-stone-500">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {categories.map((c) => (
                  <CategoryRow
                    key={c.id}
                    category={c}
                    onUpdated={(updated) => setCategories((prev) => prev.map((x) => (x.id === updated.id ? updated : x)))}
                    onDeleted={(id) => setCategories((prev) => prev.filter((x) => x.id !== id))}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-stone-900">Food items</h2>
          <button onClick={() => setShowItemForm((s) => !s)} className="flex items-center gap-1 text-sm font-medium text-orange-600 hover:underline">
            <Plus size={14} /> Add Food Item
          </button>
        </div>
        {showItemForm && (
          <ItemForm
            restaurantId={restaurantId}
            categories={categories}
            onSaved={(item) => {
              setItems((prev) => [item, ...prev]);
              setShowItemForm(false);
            }}
          />
        )}
        {items.length === 0 ? (
          <div className="mt-3">
            <EmptyState title="No food items yet" description="Add your first food item to this restaurant." />
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-stone-50 text-left text-xs uppercase text-stone-500">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Available</th>
                  <th className="px-4 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {items.map((item) => (
                  <ItemRow
                    key={item.id}
                    item={item}
                    onUpdated={(updated) => setItems((prev) => prev.map((x) => (x.id === updated.id ? updated : x)))}
                    onDeleted={(id) => setItems((prev) => prev.filter((x) => x.id !== id))}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function CategoryForm({ restaurantId, onSaved }: { restaurantId: number; onSaved: (c: any) => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    const result = await adminCreateCategory({ data: { restaurantId, name, description } });
    setSaving(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    onSaved(result.category);
    setName("");
    setDescription("");
  };

  return (
    <div className="mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-4">
      <div className="grid gap-2 sm:grid-cols-2">
        <input placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
        <input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      </div>
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button onClick={handleSave} disabled={saving} className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60">
        {saving ? "Saving..." : "Save category"}
      </button>
    </div>
  );
}

function CategoryRow({ category, onUpdated, onDeleted }: { category: any; onUpdated: (c: any) => void; onDeleted: (id: number) => void }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSave = async () => {
    const result = await adminUpdateCategory({ data: { id: category.id, name } });
    if ("category" in result && result.category) onUpdated(result.category);
    setEditing(false);
  };

  const handleToggle = async () => {
    const result = await adminUpdateCategory({ data: { id: category.id, isActive: !category.isActive } });
    if ("category" in result && result.category) onUpdated(result.category);
  };

  const handleDelete = async () => {
    await adminDeleteCategory({ data: { id: category.id } });
    onDeleted(category.id);
  };

  return (
    <tr>
      <td className="px-4 py-2">
        {editing ? (
          <input value={name} onChange={(e) => setName(e.target.value)} className="rounded border border-stone-300 px-2 py-1 text-sm" />
        ) : (
          <span className="font-medium text-stone-800">{category.name}</span>
        )}
      </td>
      <td className="px-4 py-2">
        <button
          onClick={handleToggle}
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${category.isActive ? "bg-emerald-100 text-emerald-700" : "bg-stone-200 text-stone-600"}`}
        >
          {category.isActive ? "Active" : "Disabled"}
        </button>
      </td>
      <td className="px-4 py-2 text-right">
        <div className="flex justify-end gap-2">
          {editing ? (
            <button onClick={handleSave} className="text-xs font-semibold text-orange-600">
              Save
            </button>
          ) : (
            <button onClick={() => setEditing(true)} className="text-stone-400 hover:text-orange-600">
              <Pencil size={15} />
            </button>
          )}
          {confirmDelete ? (
            <span className="flex items-center gap-1 text-xs">
              <button onClick={handleDelete} className="font-semibold text-rose-600">
                Confirm
              </button>
              <button onClick={() => setConfirmDelete(false)} className="text-stone-400">
                Cancel
              </button>
            </span>
          ) : (
            <button onClick={() => setConfirmDelete(true)} className="text-stone-400 hover:text-rose-600">
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

function ItemForm({ restaurantId, categories, onSaved }: { restaurantId: number; categories: any[]; onSaved: (i: any) => void }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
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
        price: Number(price),
      },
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

  return (
    <div className="mt-3 space-y-2 rounded-xl border border-stone-200 bg-white p-4">
      <div className="grid gap-2 sm:grid-cols-2">
        <input placeholder="Food name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
        <input placeholder="Price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm">
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
      </div>
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button onClick={handleSave} disabled={saving} className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60">
        {saving ? "Saving..." : "Save food item"}
      </button>
    </div>
  );
}

function ItemRow({ item, onUpdated, onDeleted }: { item: any; onUpdated: (i: any) => void; onDeleted: (id: number) => void }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleToggleAvailable = async () => {
    const result = await adminUpdateMenuItem({ data: { id: item.id, isAvailable: !item.isAvailable } });
    if ("item" in result && result.item) onUpdated(result.item);
  };

  const handleDelete = async () => {
    await adminDeleteMenuItem({ data: { id: item.id } });
    onDeleted(item.id);
  };

  return (
    <tr>
      <td className="px-4 py-2 font-medium text-stone-800">{item.name}</td>
      <td className="px-4 py-2 text-stone-700">{formatCurrency(item.price)}</td>
      <td className="px-4 py-2">
        <button
          onClick={handleToggleAvailable}
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${item.isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-stone-200 text-stone-600"}`}
        >
          {item.isAvailable ? "Available" : "Unavailable"}
        </button>
      </td>
      <td className="px-4 py-2 text-right">
        {confirmDelete ? (
          <span className="flex items-center justify-end gap-2 text-xs">
            <button onClick={handleDelete} className="font-semibold text-rose-600">
              Confirm
            </button>
            <button onClick={() => setConfirmDelete(false)} className="text-stone-400">
              Cancel
            </button>
          </span>
        ) : (
          <button onClick={() => setConfirmDelete(true)} className="text-stone-400 hover:text-rose-600">
            <Trash2 size={15} />
          </button>
        )}
      </td>
    </tr>
  );
}
