function formatCurrency(value) {
  const n = typeof value === "string" ? Number(value) : value;
  return `$${n.toFixed(2)}`;
}
function statusLabel(status) {
  const map = {
    placed: "Order Placed",
    accepted: "Accepted",
    preparing: "Preparing",
    ready: "Ready",
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
    rejected: "Rejected",
    cancelled: "Cancelled"
  };
  return map[status] ?? status;
}
const ORDER_STATUS_STEPS = ["placed", "accepted", "preparing", "ready", "out_for_delivery", "delivered"];
function statusColor(status) {
  if (status === "delivered") return "bg-emerald-100 text-emerald-700 border-emerald-200";
  if (status === "rejected" || status === "cancelled") return "bg-rose-100 text-rose-700 border-rose-200";
  if (status === "placed") return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-orange-100 text-orange-700 border-orange-200";
}
export {
  ORDER_STATUS_STEPS as O,
  statusColor as a,
  formatCurrency as f,
  statusLabel as s
};
