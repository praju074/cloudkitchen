import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, DollarSign, Users, UtensilsCrossed } from "lucide-react";
import { adminGetDashboard } from "../../server/orders.functions";
import { formatCurrency, statusColor, statusLabel } from "../../lib/format";
import { LineSkeleton } from "../../components/Skeleton";

export const Route = createFileRoute("/admin/")({
  loader: async () => ({ data: await adminGetDashboard() }),
  pendingComponent: () => (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-stone-200 bg-white p-4">
          <LineSkeleton className="h-3 w-1/2" />
          <LineSkeleton className="mt-3 h-6 w-2/3" />
        </div>
      ))}
    </div>
  ),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { data } = Route.useLoaderData();

  const stats = [
    { label: "Total Orders", value: data.totalOrders, icon: ClipboardList, color: "text-orange-600 bg-orange-50" },
    { label: "Revenue (Delivered)", value: formatCurrency(data.totalRevenue), icon: DollarSign, color: "text-emerald-600 bg-emerald-50" },
    { label: "Customers", value: data.totalCustomers, icon: Users, color: "text-blue-600 bg-blue-50" },
    { label: "Restaurants", value: data.totalRestaurants, icon: UtensilsCrossed, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>

      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-stone-200 bg-white p-4">
            <div className={`inline-flex rounded-lg p-2 ${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <p className="mt-3 text-2xl font-bold text-stone-900">{stat.value}</p>
            <p className="text-xs text-stone-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4">
        <h2 className="mb-3 font-semibold text-stone-900">Orders by status</h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(data.statusCounts).map(([status, count]) => (
            <span key={status} className={`rounded-full border px-3 py-1 text-sm font-medium ${statusColor(status)}`}>
              {statusLabel(status)}: {count}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4">
        <h2 className="mb-3 font-semibold text-stone-900">Recent orders</h2>
        {data.recentOrders.length === 0 ? (
          <p className="text-sm text-stone-500">No orders yet.</p>
        ) : (
          <div className="divide-y divide-stone-100">
            {data.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-2 text-sm">
                <span className="text-stone-700">Order #{order.id}</span>
                <span className="font-medium text-stone-900">{formatCurrency(order.total)}</span>
                <span className={`rounded-full border px-2 py-0.5 text-xs ${statusColor(order.status)}`}>{statusLabel(order.status)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
