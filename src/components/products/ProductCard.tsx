"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import { formatNgn } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const hasDiscount = typeof product.originalPrice === "number" && product.originalPrice > product.price;

  return (
    <article className="group flex h-full flex-col border border-border bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#d9d9d4]">
      <div className="relative aspect-[4/5] overflow-hidden bg-warm">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {product.badge ? (
            <span className="bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-charcoal uppercase">
              {product.badge}
            </span>
          ) : null}
          {product.availability === "limited" ? (
            <span className="bg-charcoal/90 px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-white uppercase">
              Limited
            </span>
          ) : null}
          {product.availability === "pre-order" ? (
            <span className="bg-champagne/90 px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-white uppercase">
              Pre-order
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
          {product.brand}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-charcoal">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted line-clamp-2">{product.description}</p>

        <div className="mt-4 flex items-baseline gap-2">
          <p className="text-lg font-semibold text-charcoal">{formatNgn(product.price)}</p>
          {hasDiscount ? (
            <p className="text-sm text-muted line-through">{formatNgn(product.originalPrice!)}</p>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span aria-label={`Demonstration rating ${product.rating} out of 5`}>
            ★ {product.rating.toFixed(1)} <span className="text-muted/80">({product.reviewCount} demo reviews)</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          View product
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
