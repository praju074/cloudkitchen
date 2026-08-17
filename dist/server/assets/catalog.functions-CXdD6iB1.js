import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import { eq, desc, and } from "drizzle-orm";
import { d as db, r as restaurants, c as categories, m as menuItems } from "./index-BAQew8w1.js";
import { r as requireAdmin } from "./auth.functions-rSuIAlow.js";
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
const getRestaurants_createServerFn_handler = createServerRpc({
  id: "cc6d120aaf60b95ff1835f193c1934931551089c8815d70470fb9dc457da9734",
  name: "getRestaurants",
  filename: "src/server/catalog.functions.ts"
}, (opts) => getRestaurants.__executeServer(opts));
const getRestaurants = createServerFn({
  method: "GET"
}).handler(getRestaurants_createServerFn_handler, async () => {
  return await db.select().from(restaurants).where(eq(restaurants.isActive, true)).orderBy(desc(restaurants.rating));
});
const getRestaurantBySlug_createServerFn_handler = createServerRpc({
  id: "af1dda91aec35f74d5beb66245ef7df6abc61e7c5ce1d63e00ff39842a5ab00f",
  name: "getRestaurantBySlug",
  filename: "src/server/catalog.functions.ts"
}, (opts) => getRestaurantBySlug.__executeServer(opts));
const getRestaurantBySlug = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(getRestaurantBySlug_createServerFn_handler, async ({
  data
}) => {
  const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.slug, data.slug));
  if (!restaurant) return null;
  const cats = await db.select().from(categories).where(and(eq(categories.restaurantId, restaurant.id), eq(categories.isActive, true))).orderBy(categories.sortOrder);
  const items = await db.select().from(menuItems).where(eq(menuItems.restaurantId, restaurant.id));
  return {
    restaurant,
    categories: cats,
    items
  };
});
const getMenuItem_createServerFn_handler = createServerRpc({
  id: "1c6e2104782cf78643dd1d1aeae103b8bc972321e84ea3797de29c643112bd3c",
  name: "getMenuItem",
  filename: "src/server/catalog.functions.ts"
}, (opts) => getMenuItem.__executeServer(opts));
const getMenuItem = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(getMenuItem_createServerFn_handler, async ({
  data
}) => {
  const [item] = await db.select().from(menuItems).where(eq(menuItems.id, data.id));
  if (!item) return null;
  const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, item.restaurantId));
  return {
    item,
    restaurant
  };
});
const adminGetRestaurants_createServerFn_handler = createServerRpc({
  id: "dfa1d937851349cd565fae734ef017db5193cf007497b9268b89c1b21024df45",
  name: "adminGetRestaurants",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminGetRestaurants.__executeServer(opts));
const adminGetRestaurants = createServerFn({
  method: "GET"
}).handler(adminGetRestaurants_createServerFn_handler, async () => {
  await requireAdmin();
  return await db.select().from(restaurants).orderBy(desc(restaurants.id));
});
const adminCreateRestaurant_createServerFn_handler = createServerRpc({
  id: "5b126b6e10ac26fdff3ffa7387be9e0173597db8d75aa0b9965fd7faa7b7c0ac",
  name: "adminCreateRestaurant",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminCreateRestaurant.__executeServer(opts));
const adminCreateRestaurant = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminCreateRestaurant_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const slug = data.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString(36);
  const [restaurant] = await db.insert(restaurants).values({
    name: data.name.trim(),
    slug,
    description: data.description ?? "",
    cuisine: data.cuisine ?? "",
    imageUrl: data.imageUrl ?? "",
    deliveryFee: String(data.deliveryFee ?? 2.99)
  }).returning();
  return restaurant;
});
const adminGetCategories_createServerFn_handler = createServerRpc({
  id: "bde90a7c8d7049e4c6d41601b449db1f00df1980d406ab8c28c7a856c867c845",
  name: "adminGetCategories",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminGetCategories.__executeServer(opts));
const adminGetCategories = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(adminGetCategories_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  return await db.select().from(categories).where(eq(categories.restaurantId, data.restaurantId)).orderBy(categories.sortOrder);
});
const adminCreateCategory_createServerFn_handler = createServerRpc({
  id: "07bc9bf4e2171780413e1c532a0594eba174de7fc6e925225ead6164256118e4",
  name: "adminCreateCategory",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminCreateCategory.__executeServer(opts));
const adminCreateCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminCreateCategory_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  if (!data.name.trim()) return {
    error: "Category name is required."
  };
  const [category] = await db.insert(categories).values({
    restaurantId: data.restaurantId,
    name: data.name.trim(),
    description: data.description ?? "",
    imageUrl: data.imageUrl ?? ""
  }).returning();
  return {
    success: true,
    category
  };
});
const adminUpdateCategory_createServerFn_handler = createServerRpc({
  id: "1504f574fcc4b9d77a110e9b84dd6e3c08397cfdd3dc1bf93f34415aafbe58c4",
  name: "adminUpdateCategory",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminUpdateCategory.__executeServer(opts));
const adminUpdateCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminUpdateCategory_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const {
    id,
    ...rest
  } = data;
  if (rest.name !== void 0 && !rest.name.trim()) return {
    error: "Category name cannot be empty."
  };
  const [category] = await db.update(categories).set(rest).where(eq(categories.id, id)).returning();
  return {
    success: true,
    category
  };
});
const adminDeleteCategory_createServerFn_handler = createServerRpc({
  id: "9e527648f15a9a2b0f754de3b16d0240639a0109e8469eeadad42dd48f5b0775",
  name: "adminDeleteCategory",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminDeleteCategory.__executeServer(opts));
const adminDeleteCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminDeleteCategory_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  await db.delete(categories).where(eq(categories.id, data.id));
  return {
    success: true
  };
});
const adminGetMenuItems_createServerFn_handler = createServerRpc({
  id: "af49c06c583266a5fec4153d586d147b8a5ac5a61f8ec73cd71d16671c728001",
  name: "adminGetMenuItems",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminGetMenuItems.__executeServer(opts));
const adminGetMenuItems = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(adminGetMenuItems_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  return await db.select().from(menuItems).where(eq(menuItems.restaurantId, data.restaurantId)).orderBy(desc(menuItems.id));
});
const adminCreateMenuItem_createServerFn_handler = createServerRpc({
  id: "07de480b247998391375267b5d6210154e39abac576bab53e1668fd38a084e94",
  name: "adminCreateMenuItem",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminCreateMenuItem.__executeServer(opts));
const adminCreateMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminCreateMenuItem_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  if (!data.name.trim() || data.price <= 0) return {
    error: "Provide a valid name and price."
  };
  const [item] = await db.insert(menuItems).values({
    restaurantId: data.restaurantId,
    categoryId: data.categoryId ?? null,
    name: data.name.trim(),
    description: data.description ?? "",
    price: String(data.price),
    imageUrl: data.imageUrl ?? "",
    isVeg: data.isVeg ?? true
  }).returning();
  return {
    success: true,
    item
  };
});
const adminUpdateMenuItem_createServerFn_handler = createServerRpc({
  id: "ff5193f5323bcece48b445f6892ecf9f1f4fe8ec4f26dff28116f604db153b10",
  name: "adminUpdateMenuItem",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminUpdateMenuItem.__executeServer(opts));
const adminUpdateMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminUpdateMenuItem_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const {
    id,
    price,
    ...rest
  } = data;
  const values = {
    ...rest
  };
  if (price !== void 0) values.price = String(price);
  const [item] = await db.update(menuItems).set(values).where(eq(menuItems.id, id)).returning();
  return {
    success: true,
    item
  };
});
const adminDeleteMenuItem_createServerFn_handler = createServerRpc({
  id: "13a5bce45d33072192ea02944c0ffa1eca4275d18d9964d7d0aeab5d42640af4",
  name: "adminDeleteMenuItem",
  filename: "src/server/catalog.functions.ts"
}, (opts) => adminDeleteMenuItem.__executeServer(opts));
const adminDeleteMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminDeleteMenuItem_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  await db.delete(menuItems).where(eq(menuItems.id, data.id));
  return {
    success: true
  };
});
export {
  adminCreateCategory_createServerFn_handler,
  adminCreateMenuItem_createServerFn_handler,
  adminCreateRestaurant_createServerFn_handler,
  adminDeleteCategory_createServerFn_handler,
  adminDeleteMenuItem_createServerFn_handler,
  adminGetCategories_createServerFn_handler,
  adminGetMenuItems_createServerFn_handler,
  adminGetRestaurants_createServerFn_handler,
  adminUpdateCategory_createServerFn_handler,
  adminUpdateMenuItem_createServerFn_handler,
  getMenuItem_createServerFn_handler,
  getRestaurantBySlug_createServerFn_handler,
  getRestaurants_createServerFn_handler
};
