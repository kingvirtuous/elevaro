"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import type { ProductCategorySlug } from "@/types/product";

interface CategorySectionProps {
  selectedCategory: ProductCategorySlug | "all";
  onSelectCategory: (category: ProductCategorySlug | "all") => void;
}

export function CategorySection({ selectedCategory, onSelectCategory }: CategorySectionProps) {
  return (
    <section id="categories" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="Explore Our Categories"
          description="Find the technology that fits your lifestyle."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`rounded-sm border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
              selectedCategory === "all"
                ? "border-charcoal bg-charcoal text-white"
                : "border-border text-muted hover:border-charcoal hover:text-charcoal"
            }`}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.slug)}
              className={`rounded-sm border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                selectedCategory === category.slug
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-border text-muted hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const active = selectedCategory === category.slug;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.slug)}
                className={`group relative overflow-hidden border text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  active ? "border-charcoal" : "border-border hover:border-[#d1d1cc]"
                }`}
              >
                <div className="relative aspect-[4/4.6] sm:aspect-[4/4.8]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
                      Category
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{category.name}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/85">{category.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                      {active ? "Selected" : "Explore category"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
