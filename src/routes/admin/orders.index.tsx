import { createFileRoute, Link } from "@tanstack/react-router";
import { adminGetOrders } from "../../server/orders.functions";
import { formatCurrency, statusColor, statusLabel } from "../../lib/format";
import { EmptyState } from "../../components/States";
import { TableRowSkeleton } from "../../components/Skeleton";

export const Route = createFileRoute("/admin/orders/")({
  loader: async () => ({ orders: await adminGetOrders() }),
  pendingComponent: () => (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <table className="w-full text-sm">
        <tbody>
          {Array.from({ length: 6 }).map((_, i) => (
            <TableRowSkeleton key={i} cols={5} />
          ))}
        </tbody>
      </table>
    </div>
  ),
  component: AdminOrdersPage,
});

function AdminOrdersPage() {
  const { orders } = Route.useLoaderData();

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Orders</h1>

      {orders.length === 0 ? (
        <div className="mt-5">
          <EmptyState title="No orders yet" description="Orders placed by customers will appear here." />
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-left text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Restaurant</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Placed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map(({ order, restaurant }) => (
                <tr key={order.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3">
                    <Link to="/admin/orders/$orderId" params={{ orderId: String(order.id) }} className="font-semibold text-orange-600 hover:underline">
                      #{order.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-stone-700">{restaurant.name}</td>
                  <td className="px-4 py-3 font-medium text-stone-900">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${statusColor(order.status)}`}>
                      {statusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-stone-500">{new Date(order.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
