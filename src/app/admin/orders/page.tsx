import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { Button } from "@/components/ui/Button";
import { listAdminOrders } from "@/lib/db/admin";
import { formatNgn } from "@/lib/format";
import type { OrderStatus } from "@/types/commerce";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Orders",
  description: "Review and fulfil customer orders.",
};

interface AdminOrdersPageProps {
  searchParams: Promise<{
    q?: string | string[];
    status?: string | string[];
    page?: string | string[];
  }>;
}

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" });

const statusOptions: Array<{ value: OrderStatus | "all"; label: string }> = [
  { value: "all", label: "All statuses" },
  { value: "processing", label: "Processing" },
  { value: "fulfilled", label: "Fulfilled" },
  { value: "cancelled", label: "Cancelled" },
];

function single(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function buildQuery(base: { q: string; status: string }, overrides: Record<string, string>): string {
  const params = new URLSearchParams();

  if (base.q) params.set("q", base.q);
  if (base.status !== "all") params.set("status", base.status);

  for (const [key, value] of Object.entries(overrides)) {
    if (value) params.set(key, value);
  }

  const queryString = params.toString();
  return queryString ? `/admin/orders?${queryString}` : "/admin/orders";
}

export default async function AdminOrdersPage({ searchParams }: AdminOrdersPageProps) {
  const params = await searchParams;
  const query = single(params.q).trim();
  const statusValue = single(params.status) || "all";
  const status = statusOptions.some((option) => option.value === statusValue)
    ? (statusValue as OrderStatus | "all")
    : "all";
  const page = Math.max(1, Number.parseInt(single(params.page) || "1", 10) || 1);

  const orders = await listAdminOrders({
    query,
    status,
    page,
    perPage: 20,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Orders</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          {orders.total} order{orders.total === 1 ? "" : "s"} placed. Update fulfilment and payment
          from each order.
        </p>
      </div>

      <form
        method="get"
        className="grid gap-3 border border-border bg-white p-4 sm:grid-cols-[1fr_auto_auto]"
      >
        <label className="flex items-center gap-2 border border-border px-3">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
          <span className="sr-only">Search orders</span>
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search order number, name, email, or phone"
            className="h-10 w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted/60"
          />
        </label>

        <select
          name="status"
          defaultValue={status}
          aria-label="Filter by order status"
          className="h-10 border border-border bg-white px-3 text-sm text-charcoal outline-none focus:border-charcoal"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <Button type="submit" variant="secondary" size="md">
          Apply
        </Button>
      </form>

      <div className="overflow-x-auto border border-border bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-warm/60 text-xs tracking-[0.08em] text-muted uppercase">
              <th scope="col" className="px-4 py-3 font-semibold">
                Order
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Customer
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Placed
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Items
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Total
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Status
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Payment
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-muted">
                  No orders match these filters.
                </td>
              </tr>
            ) : (
              orders.items.map((order) => (
                <tr key={order.id} className="align-middle">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/orders/${order.orderNumber}`}
                      className="font-medium text-charcoal transition hover:text-champagne"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-charcoal">{order.fullName}</p>
                    <p className="text-xs text-muted">{order.email}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">{dateFormatter.format(order.createdAt)}</td>
                  <td className="px-4 py-3 text-muted">{order.itemCount}</td>
                  <td className="px-4 py-3 font-medium text-charcoal">{formatNgn(order.total)}</td>
                  <td className="px-4 py-3">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3">
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {orders.pageCount > 1 ? (
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted">
            Page {orders.page} of {orders.pageCount}
          </p>
          <div className="flex gap-2">
            {orders.page > 1 ? (
              <Button
                href={buildQuery({ q: query, status }, { page: String(orders.page - 1) })}
                variant="secondary"
                size="sm"
              >
                Previous
              </Button>
            ) : null}
            {orders.page < orders.pageCount ? (
              <Button
                href={buildQuery({ q: query, status }, { page: String(orders.page + 1) })}
                variant="secondary"
                size="sm"
              >
                Next
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
