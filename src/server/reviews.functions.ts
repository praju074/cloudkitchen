import { createServerFn } from "@tanstack/react-start";
import { eq, desc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { reviews, orders, users, restaurants } from "../../db/schema.js";
import { requireUser, requireAdmin } from "./auth.functions.js";

export const getRestaurantReviews = createServerFn({ method: "GET" })
  .inputValidator((data: { restaurantId: number }) => data)
  .handler(async ({ data }) => {
    const rows = await db
      .select({ review: reviews, customer: users })
      .from(reviews)
      .innerJoin(users, eq(reviews.userId, users.id))
      .where(eq(reviews.restaurantId, data.restaurantId))
      .orderBy(desc(reviews.createdAt));
    return rows;
  });

export const submitReview = createServerFn({ method: "POST" })
  .inputValidator((data: { orderId: number; rating: number; comment?: string }) => data)
  .handler(async ({ data }) => {
    const user = await requireUser();
    if (data.rating < 1 || data.rating > 5) return { error: "Rating must be between 1 and 5." };
    const [order] = await db.select().from(orders).where(eq(orders.id, data.orderId));
    if (!order || order.userId !== user.id) return { error: "Order not found." };
    if (order.status !== "delivered") return { error: "You can only review delivered orders." };
    const [existing] = await db.select().from(reviews).where(eq(reviews.orderId, data.orderId));
    if (existing) return { error: "You have already reviewed this order." };
    const [review] = await db
      .insert(reviews)
      .values({
        orderId: order.id,
        userId: user.id,
        restaurantId: order.restaurantId,
        rating: data.rating,
        comment: data.comment ?? "",
      })
      .returning();
    return { success: true, review };
  });

// ---- Admin ----
export const adminGetReviews = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const rows = await db
    .select({ review: reviews, customer: users, order: orders, restaurant: restaurants })
    .from(reviews)
    .innerJoin(users, eq(reviews.userId, users.id))
    .innerJoin(orders, eq(reviews.orderId, orders.id))
    .innerJoin(restaurants, eq(reviews.restaurantId, restaurants.id))
    .orderBy(desc(reviews.createdAt));
  return rows;
});
