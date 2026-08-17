import { createFileRoute, redirect, Link, Outlet, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, ClipboardList, UtensilsCrossed, Star, Users, ArrowLeft } from "lucide-react";
import { getCurrentUser } from "../../server/auth.functions";

export const Route = createFileRoute("/admin")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    if (user.role !== "admin") throw redirect({ to: "/" });
    return { adminUser: user };
  },
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/orders", label: "Orders", icon: ClipboardList },
  { to: "/admin/menu", label: "Menu & Categories", icon: UtensilsCrossed },
  { to: "/admin/reviews", label: "Reviews", icon: Star },
  { to: "/admin/customers", label: "Customers", icon: Users },
];

function AdminLayout() {
  const location = useLocation();
  const { adminUser } = Route.useRouteContext();

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6">
      <aside className="hidden w-56 shrink-0 md:block">
        <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-3">
          <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wide text-stone-400">Admin Portal</p>
          <nav className="space-y-1">
            {NAV.map((item) => {
              const active = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                    active ? "bg-orange-50 text-orange-700" : "text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  <item.icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link to="/" className="mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-stone-500 hover:bg-stone-50">
            <ArrowLeft size={16} />
            Back to site
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex items-center justify-between md:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="shrink-0 rounded-full border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600"
                activeProps={{ className: "shrink-0 rounded-full border border-orange-500 bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-700" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <p className="mb-4 text-sm text-stone-500">Signed in as {adminUser.name}</p>
        <Outlet />
      </div>
    </div>
  );
}
