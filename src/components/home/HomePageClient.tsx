"use client";

import { useMemo, useState } from "react";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { CategorySection } from "./CategorySection";
import { FeaturedProducts } from "./FeaturedProducts";
import { PromotionalBanner } from "./PromotionalBanner";
import { NewArrivals } from "./NewArrivals";
import { BrandStory } from "./BrandStory";
import { ServiceHighlights } from "./ServiceHighlights";
import { NewsletterSection } from "./NewsletterSection";
import type { Product, ProductCategorySlug } from "@/types/product";

interface HomePageClientProps {
  products: Product[];
}

export function HomePageClient({ products }: HomePageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategorySlug | "all">("all");

  const newArrivals = useMemo(() => products.filter((p) => p.isNewArrival).slice(0, 4), [products]);

  const handleCategorySelect = (category: ProductCategorySlug | "all") => {
    setSelectedCategory(category);
    const target = document.getElementById("featured-products");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategorySection
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />
      <FeaturedProducts
        products={products}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <PromotionalBanner />
      <NewArrivals products={newArrivals} />
      <BrandStory />
      <ServiceHighlights />
      <NewsletterSection />
    </>
  );
}
