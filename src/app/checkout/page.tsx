import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderTotals } from "@/components/cart/OrderTotals";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getSessionUser } from "@/lib/auth/session";
import { getCartSummary } from "@/lib/commerce/cart";
import { formatNgn } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your ELEVARO order with a simulated payment.",
};

export default async function CheckoutPage() {
  const [user, cart] = await Promise.all([getSessionUser(), getCartSummary()]);

  if (!cart.id || cart.items.length === 0) {
    redirect("/cart");
  }

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Cart", href: "/cart" },
              { label: "Checkout" },
            ]}
          />
          <div className="mt-8">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              Secure checkout
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              Complete your order
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              Enter your delivery details below. Payments are simulated for this demonstration
              storefront, so no real card is charged.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
            <div>
              {!user ? (
                <div className="mb-8 flex flex-col gap-3 border border-border bg-warm/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-6 text-muted">
                    Checking out as a guest. Sign in to keep this order in your history.
                  </p>
                  <Link
                    href="/login?next=/checkout"
                    className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  >
                    Sign in
                  </Link>
                </div>
              ) : null}

              <CheckoutForm
                defaultFullName={user?.name ?? ""}
                defaultEmail={user?.email ?? ""}
              />
            </div>

            <aside className="h-fit lg:sticky lg:top-28">
              <div className="border border-border bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-base font-semibold tracking-tight text-charcoal">
                    Your order
                  </h2>
                  <Link
                    href="/cart"
                    className="text-xs font-medium text-muted underline decoration-border underline-offset-4 transition hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  >
                    Edit cart
                  </Link>
                </div>

                <ul className="mt-5 space-y-4 border-b border-border pb-5">
                  {cart.items.map((item) => (
                    <li key={item.itemId} className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-border bg-warm">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                        <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-charcoal px-1 text-[10px] font-semibold text-white">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-charcoal">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted">{item.product.brand}</p>
                      </div>
                      <p className="text-sm font-medium text-charcoal">{formatNgn(item.lineTotal)}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <OrderTotals totals={cart} />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
