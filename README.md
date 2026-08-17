# CloudCraves

CloudCraves is a cloud kitchen food ordering platform with a customer-facing storefront and a full admin portal for managing restaurants, menus, orders, and reviews.

## Features

**Customer**
- Browse restaurants and menus, add items to a cart (single-restaurant cart, persisted to `localStorage`)
- Register/login, checkout with saved delivery addresses, place orders
- Track order status through a visual timeline (placed → accepted → preparing → ready → out for delivery → delivered)
- Leave a star rating + written review for any delivered order
- Manage profile: saved addresses (add/remove) and logout

**Admin**
- Dashboard with order/revenue/customer stats and recent activity
- Order management: view full order details (customer, items, billing breakdown) and drive status transitions (Accept/Reject/Preparing/Ready/Out for Delivery/Delivered)
- Restaurant, category, and menu item CRUD, including enable/disable and delete with confirmation
- Review moderation list
- Customer directory

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19) with file-based routing and server functions
- [Drizzle ORM](https://orm.drizzle.team) on [Netlify DB](https://docs.netlify.com/database) (Postgres)
- Tailwind CSS 4 for styling, lucide-react for icons
- Cookie-based session auth (bcrypt-hashed passwords), with `customer`/`admin` roles

## Running locally

```bash
pnpm install
pnpm dev
```

The app seeds demo data (3 restaurants with menus, and a demo admin account) automatically on first load.

**Demo admin login:** `admin@cloudcraves.com` / `admin123`

Database schema changes are managed with Drizzle Kit:

```bash
npx drizzle-kit generate --name <migration_name>
```

Migrations are applied automatically by the Netlify platform; do not run `drizzle-kit migrate` manually.
