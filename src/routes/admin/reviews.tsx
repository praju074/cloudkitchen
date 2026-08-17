import { createFileRoute } from "@tanstack/react-router";
import { adminGetReviews } from "../../server/reviews.functions";
import { StarRating } from "../../components/StarRating";
import { EmptyState } from "../../components/States";
import { LineSkeleton } from "../../components/Skeleton";

export const Route = createFileRoute("/admin/reviews")({
  loader: async () => ({ reviews: await adminGetReviews() }),
  pendingComponent: () => (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-stone-200 bg-white p-4">
          <LineSkeleton className="h-4 w-1/3" />
        </div>
      ))}
    </div>
  ),
  component: AdminReviewsPage,
});

function AdminReviewsPage() {
  const { reviews } = Route.useLoaderData();

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Customer Reviews</h1>

      {reviews.length === 0 ? (
        <div className="mt-5">
          <EmptyState title="No reviews yet" description="Customer reviews for delivered orders will appear here." />
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {reviews.map(({ review, customer, order, restaurant }) => (
            <div key={review.id} className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-stone-900">{customer.name}</p>
                  <p className="text-xs text-stone-500">
                    {restaurant.name} · Order #{order.id}
                  </p>
                </div>
                <StarRating rating={review.rating} size={16} />
              </div>
              {review.comment && <p className="mt-2 text-sm text-stone-600">{review.comment}</p>}
              <p className="mt-2 text-xs text-stone-400">{new Date(review.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
