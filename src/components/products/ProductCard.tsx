"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import type { Product } from "@/types/product";
import { formatNgn } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openQuickView } = useStorefront();
  const hasDiscount =
    typeof product.originalPrice === "number" && product.originalPrice > product.price;
  const productHref = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col border border-border bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#d9d9d4]">
      <Link href={productHref} className="relative block aspect-square overflow-hidden bg-warm">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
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
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
          {product.brand}
        </p>
        <h3 className="mt-1.5 text-base font-semibold leading-snug tracking-tight text-charcoal">
          <Link
            href={productHref}
            className="transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-muted line-clamp-2">{product.description}</p>

        <div className="mt-3 flex items-baseline gap-2">
          <p className="text-base font-semibold text-charcoal">{formatNgn(product.price)}</p>
          {hasDiscount ? (
            <p className="text-xs text-muted line-through">{formatNgn(product.originalPrice!)}</p>
          ) : null}
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span aria-label={`Demonstration rating ${product.rating} out of 5`}>
            ★ {product.rating.toFixed(1)}{" "}
            <span className="text-muted/80">({product.reviewCount} demo reviews)</span>
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Quick view
          </button>
          <div className="flex items-center gap-3">
            <AddToCartButton productId={product.id} variant="compact" />
            <Link
              href={productHref}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Details
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
