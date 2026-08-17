import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus, Leaf } from "lucide-react";
import { getRestaurantBySlug } from "../../server/catalog.functions";
import { getRestaurantReviews } from "../../server/reviews.functions";
import { useCart } from "../../lib/cart-context";
import { formatCurrency } from "../../lib/format";
import { StarRating } from "../../components/StarRating";
import { FoodCardSkeleton } from "../../components/Skeleton";
import { EmptyState } from "../../components/States";

export const Route = createFileRoute("/restaurants/$slug")({
  loader: async ({ params }) => {
    const data = await getRestaurantBySlug({ data: { slug: params.slug } });
    if (!data) throw notFound();
    const reviews = await getRestaurantReviews({ data: { restaurantId: data.restaurant.id } });
    return { ...data, reviews };
  },
  pendingComponent: MenuPending,
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <EmptyState title="Restaurant not found" description="This kitchen may no longer be available." />
    </main>
  ),
  component: RestaurantPage,
});

function MenuPending() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="h-8 w-1/3 animate-pulse rounded bg-orange-100" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <FoodCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}

function RestaurantPage() {
  const { restaurant, categories, items, reviews } = Route.useLoaderData();
  const { addItem, items: cartItems, restaurantId } = useCart();
  const [tab, setTab] = useState<"menu" | "reviews">("menu");

  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.review.rating, 0) / reviews.length : Number(restaurant.rating);

  return (
    <main>
      <div className="h-52 w-full overflow-hidden bg-stone-200 sm:h-64">
        {restaurant.imageUrl && <img src={restaurant.imageUrl} alt={restaurant.name} className="h-full w-full object-cover" />}
      </div>
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-bold text-stone-900">{restaurant.name}</h1>
        <p className="mt-1 text-sm text-stone-500">{restaurant.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-600">
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
            <StarRating rating={avgRating} size={14} />
            {avgRating.toFixed(1)} ({reviews.length})
          </span>
          <span>{restaurant.cuisine}</span>
          <span>{formatCurrency(restaurant.deliveryFee ?? 0)} delivery fee</span>
        </div>

        {restaurantId && restaurantId !== restaurant.id && cartItems.length > 0 && (
          <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700">
            Adding items here will replace your current cart from another restaurant.
          </p>
        )}

        <div className="mt-6 flex gap-2 border-b border-stone-200">
          <button
            onClick={() => setTab("menu")}
            className={`border-b-2 px-3 py-2 text-sm font-semibold ${tab === "menu" ? "border-orange-600 text-orange-600" : "border-transparent text-stone-500"}`}
          >
            Menu
          </button>
          <button
            onClick={() => setTab("reviews")}
            className={`border-b-2 px-3 py-2 text-sm font-semibold ${tab === "reviews" ? "border-orange-600 text-orange-600" : "border-transparent text-stone-500"}`}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        {tab === "menu" ? (
          <div className="mt-6 space-y-8">
            {categories.length === 0 ? (
              <EmptyState title="No menu categories yet" description="This restaurant hasn't published its menu." />
            ) : (
              categories.map((category) => {
                const categoryItems = items.filter((i) => i.categoryId === category.id && i.isAvailable);
                if (categoryItems.length === 0) return null;
                return (
                  <div key={category.id}>
                    <h2 className="mb-3 text-lg font-bold text-stone-900">{category.name}</h2>
                    <div className="space-y-3">
                      {categoryItems.map((item) => {
                        const inCart = cartItems.find((c) => c.menuItemId === item.id);
                        return (
                          <div key={item.id} className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-1.5">
                                <Leaf size={14} className={item.isVeg ? "text-emerald-600" : "text-rose-500"} />
                                <h3 className="font-semibold text-stone-900">{item.name}</h3>
                              </div>
                              <p className="mt-1 line-clamp-2 text-sm text-stone-500">{item.description}</p>
                              <p className="mt-1 text-sm font-semibold text-stone-800">{formatCurrency(item.price)}</p>
                            </div>
                            {item.imageUrl && (
                              <img src={item.imageUrl} alt={item.name} className="h-20 w-20 shrink-0 rounded-lg object-cover" />
                            )}
                            {inCart ? (
                              <div className="flex items-center gap-2 rounded-full bg-orange-600 px-3 py-2 text-white">
                                <QuantityControl restaurant={restaurant} item={item} quantity={inCart.quantity} />
                              </div>
                            ) : (
                              <button
                                onClick={() =>
                                  addItem(
                                    { id: restaurant.id, name: restaurant.name, slug: restaurant.slug },
                                    { menuItemId: item.id, name: item.name, price: Number(item.price), imageUrl: item.imageUrl ?? "" }
                                  )
                                }
                                className="shrink-0 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                              >
                                Add
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {reviews.length === 0 ? (
              <EmptyState title="No reviews yet" description="Be the first to order and leave a review." />
            ) : (
              reviews.map(({ review, customer }) => (
                <div key={review.id} className="rounded-xl border border-stone-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-stone-900">{customer.name}</p>
                    <StarRating rating={review.rating} size={16} />
                  </div>
                  {review.comment && <p className="mt-2 text-sm text-stone-600">{review.comment}</p>}
                  <p className="mt-2 text-xs text-stone-400">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4">
          <Link
            to="/cart"
            className="flex w-full max-w-sm items-center justify-between rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-xl hover:bg-orange-700"
          >
            <span>{cartItems.reduce((s, i) => s + i.quantity, 0)} items in cart</span>
            <span>View cart →</span>
          </Link>
        </div>
      )}
    </main>
  );
}

function QuantityControl({
  restaurant,
  item,
  quantity,
}: {
  restaurant: { id: number; name: string; slug: string };
  item: { id: number; name: string; price: string; imageUrl: string | null };
  quantity: number;
}) {
  const { addItem, updateQuantity } = useCart();
  return (
    <div className="flex items-center gap-3">
      <button onClick={() => updateQuantity(item.id, quantity - 1)} aria-label="Decrease quantity">
        <Minus size={16} />
      </button>
      <span className="w-4 text-center text-sm font-bold">{quantity}</span>
      <button
        onClick={() =>
          addItem(restaurant, { menuItemId: item.id, name: item.name, price: Number(item.price), imageUrl: item.imageUrl ?? "" })
        }
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
