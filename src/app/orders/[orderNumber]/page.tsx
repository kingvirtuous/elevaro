import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Mail, MapPin, Package, Truck } from "lucide-react";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/orders/OrderStatusBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getSessionUser } from "@/lib/auth/session";
import { paymentMethodLabels } from "@/lib/commerce/constants";
import { canViewOrder, getOrderWithItems } from "@/lib/commerce/orders";
import { formatNgn } from "@/lib/format";

export const dynamic = "force-dynamic";

interface OrderPageProps {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ placed?: string | string[] }>;
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  const { orderNumber } = await params;

  return {
    title: `Order ${orderNumber}`,
    description: "Review your ELEVARO order confirmation and delivery details.",
  };
}

const dateFormatter = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "long",
  timeStyle: "short",
});

export default async function OrderPage({ params, searchParams }: OrderPageProps) {
  const { orderNumber } = await params;
  const query = await searchParams;
  const [order, user] = await Promise.all([getOrderWithItems(orderNumber), getSessionUser()]);

  if (!order || !canViewOrder(order, user?.id ?? null)) {
    notFound();
  }

  const placedValue = Array.isArray(query.placed) ? query.placed[0] : query.placed;
  const justPlaced = placedValue === "1";
  const addressLines = [
    order.addressLine1,
    order.addressLine2,
    [order.city, order.state].filter(Boolean).join(", "),
    [order.postalCode, order.country].filter(Boolean).join(" "),
  ].filter(Boolean);

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Orders", href: user ? "/account/orders" : "/shop" },
              { label: order.orderNumber },
            ]}
          />

          {justPlaced ? (
            <div className="mt-8 flex items-start gap-3 border border-success/30 bg-success/5 p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-charcoal">Thank you for your order.</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Your order has been placed successfully. A confirmation has been recorded with the
                  details below.
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Order confirmation
              </p>
              <h1 className="mt-3 break-words text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                {order.orderNumber}
              </h1>
              <p className="mt-3 text-sm text-muted">
                Placed {dateFormatter.format(order.createdAt)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <OrderStatusBadge status={order.status} />
              <PaymentStatusBadge status={order.paymentStatus} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
            <div className="space-y-6">
              <div className="border border-border bg-white">
                <div className="flex items-center gap-2 border-b border-border px-6 py-4">
                  <Package className="h-4 w-4 text-champagne" aria-hidden="true" />
                  <h2 className="text-sm font-semibold tracking-tight text-charcoal">
                    Items in this order
                  </h2>
                </div>
                <ul className="divide-y divide-border">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4 px-6 py-5">
                      <Link
                        href={`/products/${item.productSlug}`}
                        className="relative h-16 w-16 shrink-0 overflow-hidden border border-border bg-warm"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                          {item.brand}
                        </p>
                        <p className="mt-1 truncate text-sm font-semibold text-charcoal">
                          <Link
                            href={`/products/${item.productSlug}`}
                            className="transition hover:text-champagne"
                          >
                            {item.name}
                          </Link>
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {formatNgn(item.unitPrice)} × {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-charcoal">{formatNgn(item.lineTotal)}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border border-border bg-white p-6">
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
                    <span className="mt-1 block">{order.phone}</span>
                  </address>
                </div>

                <div className="border border-border bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-champagne" aria-hidden="true" />
                    <h2 className="text-sm font-semibold tracking-tight text-charcoal">
                      Payment & delivery
                    </h2>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">Method</dt>
                      <dd className="font-medium text-charcoal">
                        {paymentMethodLabels[order.paymentMethod]}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">Payment</dt>
                      <dd>
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-muted">Status</dt>
                      <dd>
                        <OrderStatusBadge status={order.status} />
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {order.email}
                  </p>
                </div>
              </div>
            </div>

            <aside className="h-fit lg:sticky lg:top-28">
              <div className="border border-border bg-white p-6 sm:p-7">
                <h2 className="text-base font-semibold tracking-tight text-charcoal">
                  Order summary
                </h2>
                <dl className="mt-5 space-y-3 text-sm">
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
                    <dd className="text-base font-semibold text-charcoal">
                      {formatNgn(order.total)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3">
                  <Button href="/shop" size="md" className="w-full">
                    Continue shopping
                  </Button>
                  {user ? (
                    <Button href="/account/orders" variant="secondary" size="md" className="w-full">
                      View all orders
                    </Button>
                  ) : (
                    <p className="text-center text-xs leading-5 text-muted">
                      Keep this order number to revisit your order. Sign in before your next purchase
                      to save orders to your account.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
