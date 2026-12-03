import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buildCatalogHref, type CatalogFilters } from "@/lib/catalog";
import type { Category, ProductCategorySlug } from "@/types/product";

interface CategoryNavigationProps {
  activeCategory?: ProductCategorySlug;
  filters: CatalogFilters;
  categories: Category[];
}

export function CategoryNavigation({
  activeCategory,
  filters,
  categories,
}: CategoryNavigationProps) {
  return (
    <nav aria-label="Shop categories" className="border-y border-border bg-white">
      <Container className="flex gap-2 overflow-x-auto py-3">
        <Link
          href={buildCatalogHref("/shop", filters)}
          aria-current={!activeCategory ? "page" : undefined}
          className={`shrink-0 border px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
            !activeCategory
              ? "border-charcoal bg-charcoal text-white"
              : "border-border text-muted hover:border-charcoal hover:text-charcoal"
          }`}
        >
          All products
        </Link>
        {categories.map((category) => {
          const active = activeCategory === category.slug;

          return (
            <Link
              key={category.id}
              href={buildCatalogHref(`/shop/${category.slug}`, filters)}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 border px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                active
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-border text-muted hover:border-charcoal hover:text-charcoal"
              }`}
            >
              {category.name}
            </Link>
          );
        })}
      </Container>
    </nav>
  );
}
