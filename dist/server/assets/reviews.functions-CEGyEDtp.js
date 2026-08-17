import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import { eq, desc } from "drizzle-orm";
import { d as db, u as users, e as reviews, o as orders, r as restaurants } from "./index-BAQew8w1.js";
import { a as requireUser, r as requireAdmin } from "./auth.functions-rSuIAlow.js";
import { c as createServerFn } from "../server.js";
import "drizzle-orm/netlify-db";
import "drizzle-orm/pg-core";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
const getRestaurantReviews_createServerFn_handler = createServerRpc({
  id: "b164af8a9248235c90fa56b2406eca88fe6e75d9ffd436ae7e304d6bf8bfe2cc",
  name: "getRestaurantReviews",
  filename: "src/server/reviews.functions.ts"
}, (opts) => getRestaurantReviews.__executeServer(opts));
const getRestaurantReviews = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(getRestaurantReviews_createServerFn_handler, async ({
  data
}) => {
  const rows = await db.select({
    review: reviews,
    customer: users
  }).from(reviews).innerJoin(users, eq(reviews.userId, users.id)).where(eq(reviews.restaurantId, data.restaurantId)).orderBy(desc(reviews.createdAt));
  return rows;
});
const submitReview_createServerFn_handler = createServerRpc({
  id: "7777e8848883128017849437ed4d2d41b0f214d5293a3a2ce9e546bf4514c997",
  name: "submitReview",
  filename: "src/server/reviews.functions.ts"
}, (opts) => submitReview.__executeServer(opts));
const submitReview = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(submitReview_createServerFn_handler, async ({
  data
}) => {
  const user = await requireUser();
  if (data.rating < 1 || data.rating > 5) return {
    error: "Rating must be between 1 and 5."
  };
  const [order] = await db.select().from(orders).where(eq(orders.id, data.orderId));
  if (!order || order.userId !== user.id) return {
    error: "Order not found."
  };
  if (order.status !== "delivered") return {
    error: "You can only review delivered orders."
  };
  const [existing] = await db.select().from(reviews).where(eq(reviews.orderId, data.orderId));
  if (existing) return {
    error: "You have already reviewed this order."
  };
  const [review] = await db.insert(reviews).values({
    orderId: order.id,
    userId: user.id,
    restaurantId: order.restaurantId,
    rating: data.rating,
    comment: data.comment ?? ""
  }).returning();
  return {
    success: true,
    review
  };
});
const adminGetReviews_createServerFn_handler = createServerRpc({
  id: "1bca7f6648f3ca93ce54ede5e9808501e089d6993cce72566f257b6d9ae138fe",
  name: "adminGetReviews",
  filename: "src/server/reviews.functions.ts"
}, (opts) => adminGetReviews.__executeServer(opts));
const adminGetReviews = createServerFn({
  method: "GET"
}).handler(adminGetReviews_createServerFn_handler, async () => {
  await requireAdmin();
  const rows = await db.select({
    review: reviews,
    customer: users,
    order: orders,
    restaurant: restaurants
  }).from(reviews).innerJoin(users, eq(reviews.userId, users.id)).innerJoin(orders, eq(reviews.orderId, orders.id)).innerJoin(restaurants, eq(reviews.restaurantId, restaurants.id)).orderBy(desc(reviews.createdAt));
  return rows;
});
export {
  adminGetReviews_createServerFn_handler,
  getRestaurantReviews_createServerFn_handler,
  submitReview_createServerFn_handler
};
