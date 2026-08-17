import { drizzle } from "drizzle-orm/netlify-db";
import { pgTable, timestamp, varchar, text, serial, boolean, integer, numeric } from "drizzle-orm/pg-core";
const users = pgTable("users", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  phone: text(),
  passwordHash: text("password_hash").notNull(),
  role: varchar("role", { length: 20 }).notNull().default("customer"),
  // 'customer' | 'admin'
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const addresses = pgTable("addresses", {
  id: serial().primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  label: text().notNull().default("Home"),
  line1: text().notNull(),
  line2: text(),
  city: text().notNull(),
  state: text().notNull(),
  postalCode: text("postal_code").notNull(),
  phone: text(),
  isDefault: boolean("is_default").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const restaurants = pgTable("restaurants", {
  id: serial().primaryKey(),
  name: text().notNull(),
  slug: text().notNull().unique(),
  description: text().default(""),
  imageUrl: text("image_url").default(""),
  cuisine: text().default(""),
  rating: numeric("rating", { precision: 3, scale: 2 }).default("4.5"),
  deliveryFee: numeric("delivery_fee", { precision: 10, scale: 2 }).default("2.99"),
  minOrder: numeric("min_order", { precision: 10, scale: 2 }).default("0"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const categories = pgTable("categories", {
  id: serial().primaryKey(),
  restaurantId: integer("restaurant_id").notNull().references(() => restaurants.id, { onDelete: "cascade" }),
  name: text().notNull(),
  description: text().default(""),
  imageUrl: text("image_url").default(""),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const menuItems = pgTable("menu_items", {
  id: serial().primaryKey(),
  restaurantId: integer("restaurant_id").notNull().references(() => restaurants.id, { onDelete: "cascade" }),
  categoryId: integer("category_id").references(() => categories.id, { onDelete: "set null" }),
  name: text().notNull(),
  description: text().default(""),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url").default(""),
  isVeg: boolean("is_veg").notNull().default(true),
  isAvailable: boolean("is_available").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const orders = pgTable("orders", {
  id: serial().primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  restaurantId: integer("restaurant_id").notNull().references(() => restaurants.id),
  addressId: integer("address_id").references(() => addresses.id),
  status: varchar("status", { length: 30 }).notNull().default("placed"),
  // placed -> accepted -> preparing -> ready -> out_for_delivery -> delivered ; or rejected/cancelled
  paymentStatus: varchar("payment_status", { length: 20 }).notNull().default("pending"),
  paymentMethod: varchar("payment_method", { length: 20 }).notNull().default("cod"),
  subtotal: numeric("subtotal", { precision: 10, scale: 2 }).notNull().default("0"),
  deliveryFee: numeric("delivery_fee", { precision: 10, scale: 2 }).notNull().default("0"),
  discount: numeric("discount", { precision: 10, scale: 2 }).notNull().default("0"),
  tax: numeric("tax", { precision: 10, scale: 2 }).notNull().default("0"),
  total: numeric("total", { precision: 10, scale: 2 }).notNull().default("0"),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  deliveryAddressText: text("delivery_address_text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
const orderItems = pgTable("order_items", {
  id: serial().primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  menuItemId: integer("menu_item_id").references(() => menuItems.id),
  name: text().notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer().notNull().default(1)
});
const reviews = pgTable("reviews", {
  id: serial().primaryKey(),
  orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
  userId: integer("user_id").notNull().references(() => users.id),
  restaurantId: integer("restaurant_id").notNull().references(() => restaurants.id),
  rating: integer().notNull(),
  comment: text().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
const schema = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addresses,
  categories,
  menuItems,
  orderItems,
  orders,
  restaurants,
  reviews,
  users
}, Symbol.toStringTag, { value: "Module" }));
const db = drizzle({ schema });
export {
  addresses as a,
  orderItems as b,
  categories as c,
  db as d,
  reviews as e,
  menuItems as m,
  orders as o,
  restaurants as r,
  users as u
};
