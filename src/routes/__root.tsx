import { HeadContent, Scripts, createRootRoute, Link } from "@tanstack/react-router";
import { ChefHat, ShoppingCart, User as UserIcon, LayoutDashboard } from "lucide-react";

import "../styles.css";
import { AuthProvider, useAuth } from "../lib/auth-context";
import { CartProvider, useCart } from "../lib/cart-context";
import { ensureSeedData } from "../server/seed.functions";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CloudCraves — Cloud Kitchen Ordering Platform" },
    ],
  }),
  loader: async () => {
    await ensureSeedData();
    return null;
  },
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-stone-50 text-stone-900">
        <AuthProvider>
          <CartProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </CartProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}

function SiteHeader() {
  const { user } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-orange-600">
          <ChefHat size={26} />
          <span className="text-lg tracking-tight">CloudCraves</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="hidden items-center gap-1 rounded-full border border-orange-200 px-3 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-50 sm:flex"
            >
              <LayoutDashboard size={16} />
              Admin Portal
            </Link>
          )}
          <Link to="/orders" className="hidden text-sm font-medium text-stone-600 hover:text-orange-600 sm:block">
            Orders
          </Link>
          <Link to="/cart" className="relative rounded-full p-2 text-stone-600 hover:bg-orange-50 hover:text-orange-600">
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[11px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-200"
            >
              <UserIcon size={16} />
              <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
            </Link>
          ) : (
            <Link to="/login" className="rounded-full bg-orange-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-700">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-white py-8">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-stone-500 sm:px-6">
        <p className="font-semibold text-stone-700">CloudCraves</p>
        <p className="mt-1">Cloud Kitchen &amp; Local Restaurant Ordering Platform</p>
        <p className="mt-3 text-xs text-stone-400">
          Demo admin login: admin@cloudcraves.com / admin123
        </p>
      </div>
    </footer>
  );
}
