import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Truck } from "lucide-react";
import { getRestaurants } from "../server/catalog.functions";
import { RestaurantCardSkeleton } from "../components/Skeleton";
import { EmptyState } from "../components/States";
import { formatCurrency } from "../lib/format";

export const Route = createFileRoute("/")({
  loader: async () => {
    const restaurants = await getRestaurants();
    return { restaurants };
  },
  pendingComponent: HomePending,
  component: HomePage,
});

function HomePending() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <RestaurantCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}

function HomePage() {
  const { restaurants } = Route.useLoaderData();

  return (
    <main>
      <section className="border-b border-orange-100 bg-gradient-to-b from-orange-50 to-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">Cloud Kitchen &amp; Local Restaurants</p>
          <h1 className="mt-2 max-w-xl text-3xl font-bold text-stone-900 sm:text-4xl">
            Great food, delivered fast from kitchens near you.
          </h1>
          <p className="mt-3 max-w-lg text-stone-600">
            Browse menus, place an order in a few taps, and track it from the kitchen to your door.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="mb-5 text-xl font-bold text-stone-900">Restaurants near you</h2>
        {restaurants.length === 0 ? (
          <EmptyState title="No restaurants available" description="Please check back soon — new kitchens are joining CloudCraves." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((r) => (
              <Link
                key={r.id}
                to="/restaurants/$slug"
                params={{ slug: r.slug }}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="h-40 w-full overflow-hidden bg-stone-100">
                  {r.imageUrl && (
                    <img
                      src={r.imageUrl}
                      alt={r.name}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-stone-900">{r.name}</h3>
                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      <Star size={12} className="fill-emerald-600 text-emerald-600" />
                      {Number(r.rating).toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-stone-500">{r.description}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-stone-500">
                    <span>{r.cuisine}</span>
                    <span className="flex items-center gap-1">
                      <Truck size={13} />
                      {formatCurrency(r.deliveryFee ?? 0)} delivery
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
