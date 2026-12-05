import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { Button } from "@/components/ui/Button";
import { formatNgn } from "@/lib/format";
import type { OrderListItem } from "@/types/commerce";

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" });

interface OrderHistoryListProps {
  orders: OrderListItem[];
  emptyTitle?: string;
  emptyMessage?: string;
}

export function OrderHistoryList({
  orders,
  emptyTitle = "No orders yet",
  emptyMessage = "When you place an order, it will appear here with its status and total.",
}: OrderHistoryListProps) {
  if (orders.length === 0) {
    return (
      <div className="border border-border bg-warm/40 p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-champagne">
          <Package className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-charcoal">{emptyTitle}</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">{emptyMessage}</p>
        <Button href="/shop" variant="secondary" size="sm" className="mt-5">
          Explore the catalogue
        </Button>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border border border-border bg-white">
      {orders.map((order) => (
        <li key={order.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/orders/${order.orderNumber}`}
                className="text-sm font-semibold text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                {order.orderNumber}
              </Link>
              <OrderStatusBadge status={order.status} />
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
            <p className="mt-2 text-xs text-muted">
              {dateFormatter.format(order.createdAt)} · {order.itemCount}{" "}
              {order.itemCount === 1 ? "item" : "items"}
            </p>
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-base font-semibold text-charcoal">{formatNgn(order.total)}</p>
            <Link
              href={`/orders/${order.orderNumber}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              View
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
