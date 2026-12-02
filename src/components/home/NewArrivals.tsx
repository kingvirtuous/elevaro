"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/product";

interface NewArrivalsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export function NewArrivals({ products, onQuickView }: NewArrivalsProps) {
  return (
    <section id="new-arrivals" className="bg-warm/35 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            title="Fresh Into ELEVARO"
            description="Explore the latest additions to our technology collection."
            className="mx-0"
          />
          <a
            href="#featured-products"
            className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            View All
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </Container>
    </section>
  );
}
