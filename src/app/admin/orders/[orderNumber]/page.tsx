import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MapPin, Package, Phone, Truck } from "lucide-react";
import { OrderControls } from "@/components/admin/OrderControls";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { getOrderWithItems } from "@/lib/commerce/orders";
import { paymentMethodLabels } from "@/lib/commerce/constants";
import { formatNgn } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order Detail",
  description: "Review and fulfil a customer order.",
};

interface AdminOrderPageProps {
  params: Promise<{ orderNumber: string }>;
}

const dateFormatter = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "long",
  timeStyle: "short",
});

export default async function AdminOrderPage({ params }: AdminOrderPageProps) {
  const { orderNumber } = await params;
  const order = await getOrderWithItems(orderNumber);

  if (!order) notFound();

  const addressLines = [
    order.addressLine1,
    order.addressLine2,
    [order.city, order.state].filter(Boolean).join(", "),
    [order.postalCode, order.country].filter(Boolean).join(" "),
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-muted uppercase transition hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to orders
        </Link>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="break-words text-3xl font-semibold tracking-tight text-charcoal">
              {order.orderNumber}
            </h1>
            <p className="mt-2 text-sm text-muted">Placed {dateFormatter.format(order.createdAt)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="border border-border bg-white">
            <div className="flex items-center gap-2 border-b border-border px-5 py-4">
              <Package className="h-4 w-4 text-champagne" aria-hidden="true" />
              <h2 className="text-sm font-semibold tracking-tight text-charcoal">Items</h2>
            </div>
            <ul className="divide-y divide-border">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-border bg-warm">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {item.brand}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-charcoal">{item.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {formatNgn(item.unitPrice)} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">{formatNgn(item.lineTotal)}</p>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="border border-border bg-white p-5">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-champagne" aria-hidden="true" />
                <h2 className="text-sm font-semibold tracking-tight text-charcoal">
                  Delivery address
                </h2>
              </div>
              <address className="mt-3 text-sm not-italic leading-7 text-muted">
                <span className="block font-medium text-charcoal">{order.fullName}</span>
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </section>

            <section className="border border-border bg-white p-5">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-champagne" aria-hidden="true" />
                <h2 className="text-sm font-semibold tracking-tight text-charcoal">Contact</h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <a href={`mailto:${order.email}`} className="transition hover:text-charcoal">
                    {order.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <a href={`tel:${order.phone}`} className="transition hover:text-charcoal">
                    {order.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-xs text-muted">
                Payment: {paymentMethodLabels[order.paymentMethod]}
              </p>
            </section>
          </div>
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <section className="border border-border bg-white p-5">
            <h2 className="text-sm font-semibold tracking-tight text-charcoal">Summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-medium text-charcoal">{formatNgn(order.subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Delivery</dt>
                <dd className="font-medium text-charcoal">
                  {order.shipping === 0 ? "Free" : formatNgn(order.shipping)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-border pt-3">
                <dt className="text-base font-semibold text-charcoal">Total</dt>
                <dd className="text-base font-semibold text-charcoal">{formatNgn(order.total)}</dd>
              </div>
            </dl>
          </section>

          <section className="border border-border bg-white p-5">
            <h2 className="text-sm font-semibold tracking-tight text-charcoal">Update order</h2>
            <div className="mt-4">
              <OrderControls
                orderNumber={order.orderNumber}
                status={order.status}
                paymentStatus={order.paymentStatus}
              />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
