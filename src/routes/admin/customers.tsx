import { createFileRoute } from "@tanstack/react-router";
import { adminGetCustomers } from "../../server/orders.functions";
import { EmptyState } from "../../components/States";
import { TableRowSkeleton } from "../../components/Skeleton";

export const Route = createFileRoute("/admin/customers")({
  loader: async () => ({ customers: await adminGetCustomers() }),
  pendingComponent: () => (
    <table className="w-full text-sm">
      <tbody>
        {Array.from({ length: 5 }).map((_, i) => (
          <TableRowSkeleton key={i} cols={3} />
        ))}
      </tbody>
    </table>
  ),
  component: AdminCustomersPage,
});

function AdminCustomersPage() {
  const { customers } = Route.useLoaderData();

  return (
    <div>
      <h1 className="text-2xl font-bold text-stone-900">Customers</h1>

      {customers.length === 0 ? (
        <div className="mt-5">
          <EmptyState title="No customers yet" description="Registered customers will appear here." />
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full min-w-[480px] text-sm">
            <thead className="bg-stone-50 text-left text-xs uppercase text-stone-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-medium text-stone-800">{c.name}</td>
                  <td className="px-4 py-3 text-stone-600">{c.email}</td>
                  <td className="px-4 py-3 text-stone-600">{c.phone || "—"}</td>
                  <td className="px-4 py-3 text-stone-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
