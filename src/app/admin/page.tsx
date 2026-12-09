import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  Boxes,
  PackageSearch,
  ShoppingBag,
  TriangleAlert,
  Users,
} from "lucide-react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { getAdminStats, listAdminOrders, listAdminProducts } from "@/lib/db/admin";
import { formatNgn } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "ELEVARO store overview.",
};

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" });

export default async function AdminDashboardPage() {
  const [stats, recentOrders, products] = await Promise.all([
    getAdminStats(),
    listAdminOrders({ page: 1, perPage: 5 }),
    listAdminProducts(),
  ]);

  const lowStock = products.filter((product) => product.stock <= 5).slice(0, 5);

  const cards = [
    {
      label: "Revenue",
      value: formatNgn(stats.revenue),
      detail: `${stats.orderCount} total orders`,
      icon: BadgeDollarSign,
    },
    {
      label: "Processing",
      value: String(stats.processingOrders),
      detail: "Orders awaiting fulfilment",
      icon: ShoppingBag,
    },
    {
      label: "Customers",
      value: String(stats.customerCount),
      detail: "Registered customer accounts",
      icon: Users,
    },
    {
      label: "Products",
      value: String(stats.productCount),
      detail: `${stats.lowStockCount} low on stock`,
      icon: Boxes,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Dashboard</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          A quick view of sales, fulfilment workload, and inventory health.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="border border-border bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                {card.label}
              </p>
              <card.icon className="h-5 w-5 text-champagne" aria-hidden="true" />
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-charcoal">{card.value}</p>
            <p className="mt-1 text-xs text-muted">{card.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="border border-border bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-champagne" aria-hidden="true" />
              <h2 className="text-sm font-semibold tracking-tight text-charcoal">Recent orders</h2>
            </div>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {recentOrders.items.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted">No orders have been placed yet.</p>
          ) : (
            <ul className="divide-y divide-border">
              {recentOrders.items.map((order) => (
                <li key={order.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/admin/orders/${order.orderNumber}`}
                      className="text-sm font-semibold text-charcoal transition hover:text-champagne"
                    >
                      {order.orderNumber}
                    </Link>
                    <p className="text-sm font-semibold text-charcoal">{formatNgn(order.total)}</p>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>{order.fullName}</span>
                    <span aria-hidden="true">•</span>
                    <span>{dateFormatter.format(order.createdAt)}</span>
                    <OrderStatusBadge status={order.status} />
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border border-border bg-white">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <TriangleAlert className="h-4 w-4 text-warning" aria-hidden="true" />
            <h2 className="text-sm font-semibold tracking-tight text-charcoal">Low stock</h2>
          </div>

          {lowStock.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted">All products are healthily stocked.</p>
          ) : (
            <ul className="divide-y divide-border">
              {lowStock.map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="block truncate text-sm font-semibold text-charcoal transition hover:text-champagne"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">{product.brand}</p>
                  </div>
                  <span className="shrink-0 border border-warning/30 bg-warning/5 px-2 py-1 text-xs font-semibold text-warning">
                    {product.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-border px-5 py-4">
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1 text-xs font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne"
            >
              <PackageSearch className="h-3.5 w-3.5" aria-hidden="true" />
              Manage inventory
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
