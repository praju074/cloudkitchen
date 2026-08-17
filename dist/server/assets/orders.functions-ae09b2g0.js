import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import { eq, desc, and } from "drizzle-orm";
import { d as db, a as addresses, o as orders, b as orderItems, r as restaurants, u as users } from "./index-BAQew8w1.js";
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
const STATUS_FLOW = ["placed", "accepted", "preparing", "ready", "out_for_delivery", "delivered"];
const placeOrder_createServerFn_handler = createServerRpc({
  id: "24a745cad18405ad2aa412a69c6c944c22b431df568a95429c2ccbbb9bde31e1",
  name: "placeOrder",
  filename: "src/server/orders.functions.ts"
}, (opts) => placeOrder.__executeServer(opts));
const placeOrder = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(placeOrder_createServerFn_handler, async ({
  data
}) => {
  const user = await requireUser();
  if (!data.items.length) return {
    error: "Your cart is empty."
  };
  const [address] = await db.select().from(addresses).where(eq(addresses.id, data.addressId));
  if (!address || address.userId !== user.id) return {
    error: "Please select a valid delivery address."
  };
  const subtotal = data.items.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const deliveryFee = data.deliveryFee ?? 0;
  const total = Math.round((subtotal + tax + deliveryFee) * 100) / 100;
  const [order] = await db.insert(orders).values({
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
    deliveryAddressText: `${address.line1}, ${address.line2 ? address.line2 + ", " : ""}${address.city}, ${address.state} ${address.postalCode}`
  }).returning();
  await db.insert(orderItems).values(data.items.map((l) => ({
    orderId: order.id,
    menuItemId: l.menuItemId,
    name: l.name,
    price: String(l.price),
    quantity: l.quantity
  })));
  return {
    success: true,
    orderId: order.id
  };
});
const getMyOrders_createServerFn_handler = createServerRpc({
  id: "cd133c96fe8d9e16e913dd5ca2af3ac4ac6c134298e8462467b1d1c130d72551",
  name: "getMyOrders",
  filename: "src/server/orders.functions.ts"
}, (opts) => getMyOrders.__executeServer(opts));
const getMyOrders = createServerFn({
  method: "GET"
}).handler(getMyOrders_createServerFn_handler, async () => {
  const user = await requireUser();
  const rows = await db.select({
    order: orders,
    restaurant: restaurants
  }).from(orders).innerJoin(restaurants, eq(orders.restaurantId, restaurants.id)).where(eq(orders.userId, user.id)).orderBy(desc(orders.createdAt));
  return rows;
});
const getOrderDetails_createServerFn_handler = createServerRpc({
  id: "c2ffc0d9b5b363c9f253a92c85100c7c63d8966272fa84a0381d7b74747e510a",
  name: "getOrderDetails",
  filename: "src/server/orders.functions.ts"
}, (opts) => getOrderDetails.__executeServer(opts));
const getOrderDetails = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(getOrderDetails_createServerFn_handler, async ({
  data
}) => {
  const user = await requireUser();
  const [order] = await db.select().from(orders).where(eq(orders.id, data.id));
  if (!order || order.userId !== user.id) return null;
  const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, order.restaurantId));
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return {
    order,
    restaurant,
    items
  };
});
const getReviewableOrders_createServerFn_handler = createServerRpc({
  id: "22ae7cb3495ac218068cc64b66daf620768a7200bbfaf237eee1669c80b7d48b",
  name: "getReviewableOrders",
  filename: "src/server/orders.functions.ts"
}, (opts) => getReviewableOrders.__executeServer(opts));
const getReviewableOrders = createServerFn({
  method: "GET"
}).handler(getReviewableOrders_createServerFn_handler, async () => {
  const user = await requireUser();
  return await db.select({
    order: orders,
    restaurant: restaurants
  }).from(orders).innerJoin(restaurants, eq(orders.restaurantId, restaurants.id)).where(and(eq(orders.userId, user.id), eq(orders.status, "delivered"))).orderBy(desc(orders.createdAt));
});
const adminGetOrders_createServerFn_handler = createServerRpc({
  id: "fd00b0c9c6f45f2a075f00d407b6550440466beda1a5e9ca2fdabcf704402235",
  name: "adminGetOrders",
  filename: "src/server/orders.functions.ts"
}, (opts) => adminGetOrders.__executeServer(opts));
const adminGetOrders = createServerFn({
  method: "GET"
}).handler(adminGetOrders_createServerFn_handler, async () => {
  await requireAdmin();
  return await db.select({
    order: orders,
    restaurant: restaurants
  }).from(orders).innerJoin(restaurants, eq(orders.restaurantId, restaurants.id)).orderBy(desc(orders.createdAt));
});
const adminGetOrderDetails_createServerFn_handler = createServerRpc({
  id: "6b3e3e1955558c6f12b9077dffbc339480543aa32bd2a0ae5d5ee926297ff170",
  name: "adminGetOrderDetails",
  filename: "src/server/orders.functions.ts"
}, (opts) => adminGetOrderDetails.__executeServer(opts));
const adminGetOrderDetails = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(adminGetOrderDetails_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const [order] = await db.select().from(orders).where(eq(orders.id, data.id));
  if (!order) return null;
  const [restaurant] = await db.select().from(restaurants).where(eq(restaurants.id, order.restaurantId));
  const [customer] = await db.select().from(users).where(eq(users.id, order.userId));
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return {
    order,
    restaurant,
    customer,
    items
  };
});
const adminUpdateOrderStatus_createServerFn_handler = createServerRpc({
  id: "5315ddced431f87206d7335da78109dc09fe981ca4013662540aae62d4b3f238",
  name: "adminUpdateOrderStatus",
  filename: "src/server/orders.functions.ts"
}, (opts) => adminUpdateOrderStatus.__executeServer(opts));
const adminUpdateOrderStatus = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(adminUpdateOrderStatus_createServerFn_handler, async ({
  data
}) => {
  await requireAdmin();
  const valid = [...STATUS_FLOW, "rejected", "cancelled"];
  if (!valid.includes(data.status)) return {
    error: "Invalid status."
  };
  const [order] = await db.update(orders).set({
    status: data.status,
    updatedAt: /* @__PURE__ */ new Date()
  }).where(eq(orders.id, data.id)).returning();
  return {
    success: true,
    order
  };
});
const adminGetDashboard_createServerFn_handler = createServerRpc({
  id: "ecbdbd6d807c78997481d0204c51e279741739f23cd6b586b1d0d52262f3685d",
  name: "adminGetDashboard",
  filename: "src/server/orders.functions.ts"
}, (opts) => adminGetDashboard.__executeServer(opts));
const adminGetDashboard = createServerFn({
  method: "GET"
}).handler(adminGetDashboard_createServerFn_handler, async () => {
  await requireAdmin();
  const allOrders = await db.select().from(orders);
  const allUsers = await db.select().from(users).where(eq(users.role, "customer"));
  const allRestaurants = await db.select().from(restaurants);
  const totalRevenue = allOrders.filter((o) => o.status === "delivered").reduce((sum, o) => sum + Number(o.total), 0);
  const statusCounts = {};
  for (const o of allOrders) statusCounts[o.status] = (statusCounts[o.status] ?? 0) + 1;
  return {
    totalOrders: allOrders.length,
    totalRevenue,
    totalCustomers: allUsers.length,
    totalRestaurants: allRestaurants.length,
    statusCounts,
    recentOrders: allOrders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 8)
  };
});
const adminGetCustomers_createServerFn_handler = createServerRpc({
  id: "291bd4c6033a3312e5a83bcc11045a1a4bb6505d7390e62a7da13572931ca45d",
  name: "adminGetCustomers",
  filename: "src/server/orders.functions.ts"
}, (opts) => adminGetCustomers.__executeServer(opts));
const adminGetCustomers = createServerFn({
  method: "GET"
}).handler(adminGetCustomers_createServerFn_handler, async () => {
  await requireAdmin();
  return await db.select().from(users).where(eq(users.role, "customer")).orderBy(desc(users.createdAt));
});
export {
  adminGetCustomers_createServerFn_handler,
  adminGetDashboard_createServerFn_handler,
  adminGetOrderDetails_createServerFn_handler,
  adminGetOrders_createServerFn_handler,
  adminUpdateOrderStatus_createServerFn_handler,
  getMyOrders_createServerFn_handler,
  getOrderDetails_createServerFn_handler,
  getReviewableOrders_createServerFn_handler,
  placeOrder_createServerFn_handler
};
