"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import type { Product } from "@/types/product";
import { getAvailabilityLabel } from "@/lib/catalog";
import { formatNgn } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductQuickView({ product, onClose }: ProductQuickViewProps) {
  useEffect(() => {
    if (!product) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[calc(100vh-2rem)] w-full max-w-5xl overflow-y-auto border border-border bg-white md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/90 text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          aria-label="Close quick view"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative min-h-[320px] bg-warm sm:min-h-[420px]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            {product.brand} · {product.categoryLabel}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
            {product.name}
          </h3>
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-2xl font-semibold text-charcoal">{formatNgn(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-sm text-muted line-through">{formatNgn(product.originalPrice)}</p>
            ) : null}
          </div>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{product.description}</p>
          <p className="mt-4 text-xs font-medium tracking-[0.12em] text-muted uppercase">
            {getAvailabilityLabel(product.availability)}
          </p>

          <div className="mt-6 border-t border-border pt-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-charcoal uppercase">
              Demonstration specifications
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="border-b border-border/70 pb-3">
                  <dt className="text-xs text-muted uppercase tracking-[0.1em]">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-charcoal">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6">
            <AddToCartButton productId={product.id} />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 bg-charcoal px-5 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
              >
                View full details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/shop/${product.category}`}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center border border-charcoal px-5 text-sm font-medium text-charcoal transition hover:bg-charcoal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                Shop category
              </Link>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted">
            Demonstration catalogue item. Pricing, ratings, and availability are illustrative and not
            live retail data. Checkout uses a simulated payment.
          </p>
        </div>
      </div>
    </div>
  );
}
