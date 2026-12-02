"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product, ProductCategorySlug } from "@/types/product";

interface FeaturedProductsProps {
  products: Product[];
  selectedCategory: ProductCategorySlug | "all";
  onSelectCategory: (category: ProductCategorySlug | "all") => void;
  onQuickView: (product: Product) => void;
}

export function FeaturedProducts({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickView,
}: FeaturedProductsProps) {
  const filtered =
    selectedCategory === "all"
      ? products.filter((p) => p.isFeatured)
      : products.filter((p) => p.category === selectedCategory);

  const title =
    selectedCategory === "all" ? "Technology Worth Discovering" : "Curated for Your Selection";
  const description =
    selectedCategory === "all"
      ? "Explore selected devices designed to make everyday experiences better."
      : "Products matching your selected category from the ELEVARO demonstration catalogue.";

  return (
    <section id="featured-products" className="bg-warm/40 py-20 sm:py-24">
      <Container>
        <SectionHeading title={title} description={description} />
        {selectedCategory !== "all" ? (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Clear category filter
            </button>
          </div>
        ) : null}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted">
            No products are currently available in this demonstration category.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
