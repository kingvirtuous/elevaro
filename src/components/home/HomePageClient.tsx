"use client";

import { useMemo, useState } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { CategorySection } from "./CategorySection";
import { FeaturedProducts } from "./FeaturedProducts";
import { PromotionalBanner } from "./PromotionalBanner";
import { NewArrivals } from "./NewArrivals";
import { BrandStory } from "./BrandStory";
import { ServiceHighlights } from "./ServiceHighlights";
import { NewsletterSection } from "./NewsletterSection";
import { ProductQuickView } from "@/components/products/ProductQuickView";
import type { Product, ProductCategorySlug } from "@/types/product";

interface HomePageClientProps {
  products: Product[];
}

export function HomePageClient({ products }: HomePageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategorySlug | "all">("all");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const newArrivals = useMemo(() => products.filter((p) => p.isNewArrival).slice(0, 4), [products]);

  const handleCategorySelect = (category: ProductCategorySlug | "all") => {
    setSelectedCategory(category);
    const target = document.getElementById("featured-products");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <AnnouncementBar />
      <Header products={products} onSelectProduct={setQuickViewProduct} />
      <main>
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
          onQuickView={setQuickViewProduct}
        />
        <PromotionalBanner />
        <NewArrivals products={newArrivals} onQuickView={setQuickViewProduct} />
        <BrandStory />
        <ServiceHighlights />
        <NewsletterSection />
      </main>
      <Footer />
      <ProductQuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}
