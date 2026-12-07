import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { clearCartAction } from "@/app/cart/actions";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { OrderTotals } from "@/components/cart/OrderTotals";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getCartSummary } from "@/lib/commerce/cart";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review the products in your ELEVARO cart before checkout.",
};

export default async function CartPage() {
  const cart = await getCartSummary();
  const isEmpty = cart.items.length === 0;

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Shopping cart
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                Your cart
              </h1>
            </div>
            {!isEmpty ? (
              <p className="text-sm text-muted">
                {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"} ready for checkout
              </p>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          {isEmpty ? (
            <div className="mx-auto max-w-lg border border-border bg-warm/40 p-10 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-champagne">
                <ShoppingCart className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-semibold tracking-tight text-charcoal">
                Your cart is empty
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Explore the catalogue and add something you love. Your selections will be waiting
                here.
              </p>
              <Button href="/shop" size="lg" className="mt-7">
                Browse products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-12">
              <div className="border border-border bg-white p-6 sm:p-8">
                {cart.items.map((item) => (
                  <CartLineItem key={item.itemId} item={item} />
                ))}
              </div>

              <aside className="h-fit lg:sticky lg:top-28">
                <div className="border border-border bg-white p-6 sm:p-7">
                  <h2 className="text-base font-semibold tracking-tight text-charcoal">
                    Order summary
                  </h2>
                  <div className="mt-5">
                    <OrderTotals totals={cart}>
                      <Button href="/checkout" size="lg" className="w-full">
                        Proceed to checkout
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Link
                        href="/shop"
                        className="mt-4 block text-center text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                      >
                        Continue shopping
                      </Link>
                    </OrderTotals>
                  </div>
                </div>

                <form action={clearCartAction} className="mt-4 text-center">
                  <button
                    type="submit"
                    className="text-xs font-medium text-muted underline decoration-border underline-offset-4 transition hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  >
                    Clear cart
                  </button>
                </form>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
