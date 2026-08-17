import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { getMyOrders } from "../../server/orders.functions";
import { getCurrentUser } from "../../server/auth.functions";
import { formatCurrency, statusColor, statusLabel } from "../../lib/format";
import { EmptyState } from "../../components/States";
import { TableRowSkeleton } from "../../components/Skeleton";
import { PackageSearch } from "lucide-react";

export const Route = createFileRoute("/orders/")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
  },
  loader: async () => ({ orders: await getMyOrders() }),
  pendingComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <table className="w-full">
        <tbody>
          {Array.from({ length: 4 }).map((_, i) => (
            <TableRowSkeleton key={i} cols={3} />
          ))}
        </tbody>
      </table>
    </main>
  ),
  component: OrdersPage,
});

function OrdersPage() {
  const { orders } = Route.useLoaderData();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-stone-900">Order History</h1>

      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={<PackageSearch size={36} />}
            title="No orders yet"
            description="Once you place an order, it will show up here."
            action={
              <Link to="/" className="rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700">
                Browse restaurants
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {orders.map(({ order, restaurant }) => (
            <Link
              key={order.id}
              to="/orders/$orderId"
              params={{ orderId: String(order.id) }}
              className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4 hover:border-orange-300"
            >
              <div>
                <p className="font-semibold text-stone-900">{restaurant.name}</p>
                <p className="text-sm text-stone-500">
                  Order #{order.id} · {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-stone-900">{formatCurrency(order.total)}</p>
                <span className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${statusColor(order.status)}`}>
                  {statusLabel(order.status)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
