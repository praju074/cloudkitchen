import { createServerFn } from "@tanstack/react-start";
import { eq, desc, and } from "drizzle-orm";
import { db } from "../../db/index.js";
import { orders, orderItems, addresses, restaurants, users } from "../../db/schema.js";
import { requireUser, requireAdmin } from "./auth.functions.js";

const STATUS_FLOW = ["placed", "accepted", "preparing", "ready", "out_for_delivery", "delivered"];

export type CartLine = { menuItemId: number; name: string; price: number; quantity: number };

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      restaurantId: number;
      addressId: number;
      items: CartLine[];
      deliveryFee: number;
      paymentMethod?: string;
    }) => data
  )
  .handler(async ({ data }) => {
    const user = await requireUser();
    if (!data.items.length) return { error: "Your cart is empty." };
    const [address] = await db.select().from(addresses).where(eq(addresses.id, data.addressId));
    if (!address || address.userId !== user.id) return { error: "Please select a valid delivery address." };

    const subtotal = data.items.reduce((sum, l) => sum + l.price * l.quantity, 0);
    const tax = Math.round(subtotal * 0.05 * 100) / 100;
    const deliveryFee = data.deliveryFee ?? 0;
    const total = Math.round((subtotal + tax + deliveryFee) * 100) / 100;

    const [order] = await db
      .insert(orders)
      .values({
        userId: user.id,
        restaurantId: data.restaurantId,
        addressId: address.id,
        status: "placed",
        paymentStatus: data.paymentMethod === "cod" ? "pending" : "paid",
        paymentMethod: data.paymentMethod ?? "cod",
        subtotal: String(subtotal),
        deliveryFee: String(deliveryFee),
        discount: "0",
        tax: String(tax),
        total: String(total),
        customerName: user.name,
        customerPhone: address.phone || "",
        deliveryAddressText: `${address.line1}, ${address.line2 ? address.line2 + ", " : ""}${address.city}, ${address.state} ${address.postalCode}`,
      })
      .returning();

    await db.insert(orderItems).values(
      data.items.map((l) => ({
        orderId: order.id,
        menuItemId: l.menuItemId,
        name: l.name,
        price: String(l.price),
        quantity: l.quantity,
      }))
    );

    return { success: true, orderId: order.id };
  });

export const getMyOrders = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireUser();
  const rows = await db
    .select({ order: orders, restaurant: restaurants })
    .from(orders)
    .innerJoin(restaurants, eq(orders.restaurantId, restaurants.id))
    .where(eq(orders.userId, user.id))
    .orderBy(desc(orders.createdAt));
  return rows;
});

export const getOrderDetails = createServerFn({ method: "GET" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const user = await requireUser();
    const [order] = await db.select().from(orders).where(eq(orders.id, data.id));
    if (!order || order.userId !== user.id) return null;
    const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, order.restaurantId));
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    return { order, restaurant, items };
  });

export const getReviewableOrders = createServerFn({ method: "GET" }).handler(async () => {
  const user = await requireUser();
  return await db
    .select({ order: orders, restaurant: restaurants })
    .from(orders)
    .innerJoin(restaurants, eq(orders.restaurantId, restaurants.id))
    .where(and(eq(orders.userId, user.id), eq(orders.status, "delivered")))
    .orderBy(desc(orders.createdAt));
});

// ---- Admin order management ----
export const adminGetOrders = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  return await db
    .select({ order: orders, restaurant: restaurants })
    .from(orders)
    .innerJoin(restaurants, eq(orders.restaurantId, restaurants.id))
    .orderBy(desc(orders.createdAt));
});

export const adminGetOrderDetails = createServerFn({ method: "GET" })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const [order] = await db.select().from(orders).where(eq(orders.id, data.id));
    if (!order) return null;
    const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, order.restaurantId));
    const [customer] = await db.select().from(users).where(eq(users.id, order.userId));
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    return { order, restaurant, customer, items };
  });

export const adminUpdateOrderStatus = createServerFn({ method: "POST" })
  .inputValidator((data: { id: number; status: string }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const valid = [...STATUS_FLOW, "rejected", "cancelled"];
    if (!valid.includes(data.status)) return { error: "Invalid status." };
    const [order] = await db
      .update(orders)
      .set({ status: data.status, updatedAt: new Date() })
      .where(eq(orders.id, data.id))
      .returning();
    return { success: true, order };
  });

export const adminGetDashboard = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const allOrders = await db.select().from(orders);
  const allUsers = await db.select().from(users).where(eq(users.role, "customer"));
  const allRestaurants = await db.select().from(restaurants);
  const totalRevenue = allOrders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + Number(o.total), 0);
  const statusCounts: Record<string, number> = {};
  for (const o of allOrders) statusCounts[o.status] = (statusCounts[o.status] ?? 0) + 1;
  return {
    totalOrders: allOrders.length,
    totalRevenue,
    totalCustomers: allUsers.length,
    totalRestaurants: allRestaurants.length,
    statusCounts,
    recentOrders: allOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 8),
  };
});

export const adminGetCustomers = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  return await db.select().from(users).where(eq(users.role, "customer")).orderBy(desc(users.createdAt));
});
