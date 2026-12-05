import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { serviceHighlights } from "@/data/site";
import { getAvailabilityLabel } from "@/lib/catalog";
import { formatNgn } from "@/lib/format";
import type { Category, Product } from "@/types/product";
import { AddToCartButton } from "./AddToCartButton";
import { ProductGrid } from "./ProductGrid";

interface ProductDetailProps {
  product: Product;
  category: Category;
  relatedProducts: Product[];
}

export function ProductDetail({ product, category, relatedProducts }: ProductDetailProps) {
  const hasDiscount =
    typeof product.originalPrice === "number" && product.originalPrice > product.price;
  const savings = hasDiscount ? product.originalPrice! - product.price : 0;

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-8 sm:py-10">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              { label: category.name, href: `/shop/${category.slug}` },
              { label: product.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden border border-border bg-warm sm:aspect-[5/4]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                  {product.badge ? (
                    <span className="bg-white/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-charcoal uppercase">
                      {product.badge}
                    </span>
                  ) : null}
                  {product.isNewArrival ? (
                    <span className="bg-champagne px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                      New arrival
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                {product.brand}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                {product.name}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
                <span aria-label={`Demonstration rating ${product.rating} out of 5`}>
                  ★ {product.rating.toFixed(1)} ({product.reviewCount} demo reviews)
                </span>
                <span className="h-1 w-1 rounded-full bg-border" aria-hidden="true" />
                <span>{getAvailabilityLabel(product.availability)}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <p className="text-3xl font-semibold text-charcoal">{formatNgn(product.price)}</p>
                {hasDiscount ? (
                  <p className="text-base text-muted line-through">
                    {formatNgn(product.originalPrice!)}
                  </p>
                ) : null}
                {hasDiscount ? (
                  <span className="bg-warm px-2.5 py-1 text-xs font-medium text-charcoal">
                    Save {formatNgn(savings)}
                  </span>
                ) : null}
              </div>

              <p className="mt-6 text-base leading-8 text-muted">{product.description}</p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <AddToCartButton productId={product.id} className="w-full sm:w-auto" />
                <Button href="/shop" variant="secondary" size="lg">
                  Continue shopping
                </Button>
              </div>

              <div className="mt-7 border border-border bg-white p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">Demonstration product page</p>
                    <p className="mt-1 text-xs leading-6 text-muted">
                      Pricing, availability, and reviews are illustrative. Checkout uses a simulated
                      payment, so no real card is ever charged.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
                {serviceHighlights.slice(0, 3).map((item) => {
                  const Icon = item.icon;
                  return (
                    <span key={item.title} className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 text-champagne" aria-hidden="true" />
                      {item.title}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Product overview
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                Considered technology, clearly presented.
              </h2>
              <p className="mt-5 text-base leading-8 text-muted">
                {product.name} is part of the ELEVARO demonstration catalogue, selected for its
                balance of design, performance, and everyday usefulness. Review the highlighted
                specifications below before exploring related products.
              </p>
              <div className="mt-6 flex items-start gap-3 border-l-2 border-champagne pl-4">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                <p className="text-sm leading-6 text-muted">
                  Specifications and pricing on this page are illustrative and not live retail data.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-xs font-semibold tracking-[0.16em] text-charcoal uppercase">
                Key specifications
              </h2>
              <dl className="mt-5 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 border-b border-border py-4"
                  >
                    <dt className="text-xs tracking-[0.1em] text-muted uppercase">{spec.label}</dt>
                    <dd className="text-sm font-medium text-charcoal">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#services"
                  className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  Delivery and support information
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-warm/35 py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Keep exploring
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
                You may also like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Browse all products
            </Link>
          </div>
          <div className="mt-8">
            <ProductGrid products={relatedProducts} />
          </div>
        </Container>
      </section>
    </>
  );
}
