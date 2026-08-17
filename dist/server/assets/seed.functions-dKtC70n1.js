import { c as createServerRpc } from "./createServerRpc-D_-6bKnO.js";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { d as db, r as restaurants, c as categories, m as menuItems, u as users } from "./index-BAQew8w1.js";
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
const DEMO_RESTAURANTS = [{
  name: "Spice Route Kitchen",
  slug: "spice-route-kitchen",
  description: "Bold North Indian curries and tandoor classics, cooked to order.",
  cuisine: "Indian",
  imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
  categories: [{
    name: "Starters",
    items: [{
      name: "Paneer Tikka",
      price: 8.99,
      description: "Char-grilled cottage cheese with mint chutney.",
      isVeg: true
    }, {
      name: "Chicken 65",
      price: 9.49,
      description: "Crispy fried chicken tossed in curry leaf tempering.",
      isVeg: false
    }]
  }, {
    name: "Mains",
    items: [{
      name: "Butter Chicken",
      price: 13.99,
      description: "Tandoori chicken simmered in creamy tomato gravy.",
      isVeg: false
    }, {
      name: "Paneer Butter Masala",
      price: 12.49,
      description: "Cottage cheese cubes in a rich buttery tomato sauce.",
      isVeg: true
    }, {
      name: "Dal Makhani",
      price: 10.99,
      description: "Slow-cooked black lentils finished with cream.",
      isVeg: true
    }]
  }, {
    name: "Breads & Rice",
    items: [{
      name: "Garlic Naan",
      price: 3.49,
      description: "Tandoor-baked flatbread with roasted garlic.",
      isVeg: true
    }, {
      name: "Jeera Rice",
      price: 4.49,
      description: "Basmati rice tempered with cumin.",
      isVeg: true
    }]
  }]
}, {
  name: "Bella Napoli Pizzeria",
  slug: "bella-napoli-pizzeria",
  description: "Wood-fired Neapolitan pizza and handmade pasta.",
  cuisine: "Italian",
  imageUrl: "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=800&q=80",
  categories: [{
    name: "Pizza",
    items: [{
      name: "Margherita",
      price: 11.99,
      description: "San Marzano tomato, fresh mozzarella, basil.",
      isVeg: true
    }, {
      name: "Pepperoni",
      price: 13.49,
      description: "Double pepperoni with mozzarella and oregano.",
      isVeg: false
    }]
  }, {
    name: "Pasta",
    items: [{
      name: "Spaghetti Carbonara",
      price: 12.99,
      description: "Guanciale, egg yolk, pecorino, cracked pepper.",
      isVeg: false
    }, {
      name: "Penne Arrabbiata",
      price: 10.49,
      description: "Spicy tomato sauce with garlic and chili.",
      isVeg: true
    }]
  }, {
    name: "Desserts",
    items: [{
      name: "Tiramisu",
      price: 6.49,
      description: "Espresso-soaked ladyfingers with mascarpone.",
      isVeg: true
    }]
  }]
}, {
  name: "Green Bowl Cafe",
  slug: "green-bowl-cafe",
  description: "Fresh salads, grain bowls, and cold-pressed juices.",
  cuisine: "Healthy",
  imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
  categories: [{
    name: "Bowls",
    items: [{
      name: "Quinoa Power Bowl",
      price: 10.99,
      description: "Quinoa, chickpeas, avocado, tahini dressing.",
      isVeg: true
    }, {
      name: "Grilled Chicken Bowl",
      price: 12.49,
      description: "Grilled chicken, greens, brown rice, salsa.",
      isVeg: false
    }]
  }, {
    name: "Juices",
    items: [{
      name: "Green Detox",
      price: 5.49,
      description: "Kale, apple, cucumber, lemon, ginger.",
      isVeg: true
    }]
  }]
}];
const ensureSeedData_createServerFn_handler = createServerRpc({
  id: "ed1710d6556a6e1472c6f4233a19d85841eafc9d6899d2967811be317ed2fdf6",
  name: "ensureSeedData",
  filename: "src/server/seed.functions.ts"
}, (opts) => ensureSeedData.__executeServer(opts));
const ensureSeedData = createServerFn({
  method: "GET"
}).handler(ensureSeedData_createServerFn_handler, async () => {
  const existing = await db.select().from(restaurants).limit(1);
  if (existing.length === 0) {
    for (const r of DEMO_RESTAURANTS) {
      const [restaurant] = await db.insert(restaurants).values({
        name: r.name,
        slug: r.slug,
        description: r.description,
        cuisine: r.cuisine,
        imageUrl: r.imageUrl,
        rating: "4.6",
        deliveryFee: "2.99"
      }).returning();
      let sortOrder = 0;
      for (const c of r.categories) {
        const [category] = await db.insert(categories).values({
          restaurantId: restaurant.id,
          name: c.name,
          sortOrder: sortOrder++
        }).returning();
        for (const item of c.items) {
          await db.insert(menuItems).values({
            restaurantId: restaurant.id,
            categoryId: category.id,
            name: item.name,
            description: item.description,
            price: String(item.price),
            isVeg: item.isVeg,
            imageUrl: r.imageUrl
          });
        }
      }
    }
  }
  const [admin] = await db.select().from(users).where(eq(users.email, "admin@cloudcraves.com"));
  if (!admin) {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await db.insert(users).values({
      name: "CloudCraves Admin",
      email: "admin@cloudcraves.com",
      passwordHash,
      role: "admin"
    });
  }
  return {
    success: true
  };
});
export {
  ensureSeedData_createServerFn_handler
};
