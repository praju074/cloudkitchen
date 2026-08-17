# AGENTS.md

Overview of the CloudCraves codebase for developers and AI agents.

## Project Overview

CloudCraves is a cloud kitchen ordering platform: a customer storefront (browse restaurants, order food, track delivery, leave reviews) plus an admin portal (orders, menu/category management, reviews, customers, dashboard). Built with TanStack Start and deployed on Netlify, using Netlify DB (Postgres via Drizzle ORM) for persistence.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Database | Netlify DB (Postgres) via Drizzle ORM (`@beta`) |
| Auth | Custom cookie-session auth (bcryptjs) |
| Icons | lucide-react |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── db
│   ├── schema.ts        # Drizzle schema: users, addresses, restaurants, categories, menuItems, orders, orderItems, reviews
│   └── index.ts          # Drizzle client (drizzle-orm/netlify-db)
├── drizzle.config.ts      # Drizzle Kit config; migrations output to netlify/database/migrations
├── netlify/database/migrations/  # Generated SQL migrations (do not hand-edit or apply manually)
├── src
│   ├── components
│   │   ├── Skeleton.tsx   # Loading skeleton primitives used via route pendingComponent
│   │   ├── StarRating.tsx # Star rating display/input
│   │   └── States.tsx     # EmptyState / ErrorState shared UI
│   ├── lib
│   │   ├── auth-context.tsx   # AuthProvider/useAuth (current user, refresh, logout)
│   │   ├── cart-context.tsx   # CartProvider/useCart, localStorage-persisted, single-restaurant cart
│   │   └── format.ts          # formatCurrency, order status labels/colors/steps
│   ├── server
│   │   ├── auth.functions.ts      # register/login/logout/getCurrentUser + requireUser/requireAdmin guards
│   │   ├── catalog.functions.ts   # public catalog reads + admin CRUD for restaurants/categories/menuItems
│   │   ├── address.functions.ts   # customer address CRUD
│   │   ├── orders.functions.ts    # place/list/detail orders (customer) + admin order queries/status updates/dashboard
│   │   ├── reviews.functions.ts   # submit/list reviews (customer) + admin review listing
│   │   └── seed.functions.ts      # idempotent demo data seeding, invoked from root loader
│   └── routes
│       ├── __root.tsx              # Root shell: AuthProvider/CartProvider, header/footer, calls ensureSeedData()
│       ├── index.tsx                # Restaurant listing (home)
│       ├── login.tsx / register.tsx
│       ├── restaurants/$slug.tsx    # Menu browsing + add to cart + reviews tab
│       ├── cart.tsx / checkout.tsx
│       ├── orders/index.tsx, orders/$orderId.tsx  # Order history, tracking, review submission
│       ├── profile.tsx              # Addresses + logout
│       └── admin/
│           ├── route.tsx            # Admin layout + role gate (beforeLoad)
│           ├── index.tsx            # Dashboard
│           ├── orders.index.tsx, orders.$orderId.tsx  # Order list/detail + status transitions
│           ├── menu.tsx             # Restaurant/category/menu-item CRUD
│           ├── reviews.tsx
│           └── customers.tsx
├── netlify.toml
├── package.json
└── tsconfig.json
```

## Key Concepts

### Auth

Custom cookie-session auth (`SESSION_COOKIE = "cc_session"`, httpOnly) rather than Netlify Identity, because Netlify Identity does not work against `netlify dev`/localhost and this app needs simple role-based (`customer`/`admin`) gating. Passwords are hashed with bcryptjs. `requireUser()`/`requireAdmin()` helpers in `auth.functions.ts` throw on unauthenticated/unauthorized access and are called at the top of every protected server function.

### Server functions

All data access goes through `createServerFn` functions in `src/server/*.functions.ts`, each using `.inputValidator(...)` (never `.validator`). Route loaders call these directly; mutations are called from client components via `.mutate` / direct invocation.

### Order status flow

`placed → accepted → preparing → ready → out_for_delivery → delivered`, with `rejected`/`cancelled` as terminal side-branches from `placed`/`accepted`. `STATUS_FLOW` in `orders.functions.ts` is the source of truth and is enforced server-side in `adminUpdateOrderStatus`.

### Reviews

A review can only be submitted for an order in `delivered` status, belonging to the requesting user, and only once per order (enforced in `submitReview`).

### Cart

`cart-context.tsx` persists cart state to `localStorage` (`cloudcraves_cart`). The cart is restricted to a single restaurant at a time — adding an item from a different restaurant replaces the current cart contents.

### Loading/empty/error UI

Routes use `pendingComponent` with skeleton components (`src/components/Skeleton.tsx`) instead of plain "Loading..." text, and render `EmptyState`/`ErrorState` (`src/components/States.tsx`) for empty results and failed loads/mutations.

## Conventions

- Route files mix directory nesting and flat dot-notation for admin sub-routes (e.g. `admin/orders.index.tsx`, `admin/orders.$orderId.tsx` as children of the `admin/route.tsx` layout) — this matches TanStack Router's file-based routing conventions.
- Money columns are Postgres `numeric`, which Drizzle returns as strings; `formatCurrency` accepts `number | string`.
- Migrations are generated with `npx drizzle-kit generate --name <name>` and applied automatically by the platform — never run `drizzle-kit migrate`/`push` manually.
