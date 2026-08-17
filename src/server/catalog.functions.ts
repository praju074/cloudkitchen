import { createServerFn } from "@tanstack/react-start";
import { and, eq, desc } from "drizzle-orm";
import { db } from "../../db/index.js";
import { restaurants, categories, menuItems } from "../../db/schema.js";
import { requireAdmin } from "./auth.functions.js";

export const getRestaurants = createServerFn({ method: "GET" }).handler(async () => {
  return await db.select().from(restaurants).where(eq(restaurants.isActive, true)).orderBy(desc(restaurants.rating));
});

export const getRestaurantBySlug = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) => data)
  .handler(async ({ data }) => {
    const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.slug, data.slug));
    if (!restaurant) return null;
    const cats = await db
      .select()
      .from(categories)
      .where(and(eq(categories.restaurantId, restaurant.id), eq(categories.isActive, true)))
      .orderBy(categories.sortOrder);
    const items = await db.select().from(menuItems).where(eq(menuItems.restaurantId, restaurant.id));
    return { restaurant, categories: cats, items };
  });

export const getMenuItem = createServerFn({ method: "GET" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const [item] = await db.select().from(menuItems).where(eq(menuItems.id, data.id));
    if (!item) return null;
    const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, item.restaurantId));
    return { item, restaurant };
  });

// ---- Admin: restaurants ----
export const adminGetRestaurants = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  return await db.select().from(restaurants).orderBy(desc(restaurants.id));
});

export const adminCreateRestaurant = createServerFn({ method: "POST" })
  .inputValidator((data: { name: string; description?: string; cuisine?: string; imageUrl?: string; deliveryFee?: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const slug = data.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString(36);
    const [restaurant] = await db
      .insert(restaurants)
      .values({
        name: data.name.trim(),
        slug,
        description: data.description ?? "",
        cuisine: data.cuisine ?? "",
        imageUrl: data.imageUrl ?? "",
        deliveryFee: String(data.deliveryFee ?? 2.99),
      })
      .returning();
    return restaurant;
  });

// ---- Admin: categories ----
export const adminGetCategories = createServerFn({ method: "GET" })
  .inputValidator((data: { restaurantId: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    return await db.select().from(categories).where(eq(categories.restaurantId, data.restaurantId)).orderBy(categories.sortOrder);
  });

export const adminCreateCategory = createServerFn({ method: "POST" })
  .inputValidator((data: { restaurantId: number; name: string; description?: string; imageUrl?: string }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.name.trim()) return { error: "Category name is required." };
    const [category] = await db
      .insert(categories)
      .values({
        restaurantId: data.restaurantId,
        name: data.name.trim(),
        description: data.description ?? "",
        imageUrl: data.imageUrl ?? "",
      })
      .returning();
    return { success: true, category };
  });

export const adminUpdateCategory = createServerFn({ method: "POST" })
  .inputValidator((data: { id: number; name?: string; description?: string; imageUrl?: string; isActive?: boolean }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { id, ...rest } = data;
    if (rest.name !== undefined && !rest.name.trim()) return { error: "Category name cannot be empty." };
    const [category] = await db.update(categories).set(rest).where(eq(categories.id, id)).returning();
    return { success: true, category };
  });

export const adminDeleteCategory = createServerFn({ method: "POST" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    await db.delete(categories).where(eq(categories.id, data.id));
    return { success: true };
  });

// ---- Admin: menu items ----
export const adminGetMenuItems = createServerFn({ method: "GET" })
  .inputValidator((data: { restaurantId: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    return await db.select().from(menuItems).where(eq(menuItems.restaurantId, data.restaurantId)).orderBy(desc(menuItems.id));
  });

export const adminCreateMenuItem = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      restaurantId: number;
      categoryId?: number | null;
      name: string;
      description?: string;
      price: number;
      imageUrl?: string;
      isVeg?: boolean;
    }) => data
  )
  .handler(async ({ data }) => {
    await requireAdmin();
    if (!data.name.trim() || data.price <= 0) return { error: "Provide a valid name and price." };
    const [item] = await db
      .insert(menuItems)
      .values({
        restaurantId: data.restaurantId,
        categoryId: data.categoryId ?? null,
        name: data.name.trim(),
        description: data.description ?? "",
        price: String(data.price),
        imageUrl: data.imageUrl ?? "",
        isVeg: data.isVeg ?? true,
      })
      .returning();
    return { success: true, item };
  });

export const adminUpdateMenuItem = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      id: number;
      categoryId?: number | null;
      name?: string;
      description?: string;
      price?: number;
      imageUrl?: string;
      isVeg?: boolean;
      isAvailable?: boolean;
    }) => data
  )
  .handler(async ({ data }) => {
    await requireAdmin();
    const { id, price, ...rest } = data;
    const values: Record<string, unknown> = { ...rest };
    if (price !== undefined) values.price = String(price);
    const [item] = await db.update(menuItems).set(values).where(eq(menuItems.id, id)).returning();
    return { success: true, item };
  });

export const adminDeleteMenuItem = createServerFn({ method: "POST" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    await db.delete(menuItems).where(eq(menuItems.id, data.id));
    return { success: true };
  });
