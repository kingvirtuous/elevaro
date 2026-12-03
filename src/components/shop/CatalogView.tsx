import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Category, Product } from "@/types/product";
import {
  buildCatalogHref,
  defaultCatalogFilters,
  type CatalogFilters as CatalogFilterState,
} from "@/lib/catalog";
import { CatalogFilters } from "./CatalogFilters";
import { CatalogSortSelect } from "./CatalogSortSelect";
import { CategoryNavigation } from "./CategoryNavigation";

interface CatalogViewProps {
  title: string;
  description: string;
  category?: Category;
  categories: Category[];
  basePath: string;
  filters: CatalogFilterState;
  products: Product[];
  scopeCount: number;
  brands: string[];
}

export function CatalogView({
  title,
  description,
  category,
  categories,
  basePath,
  filters,
  products,
  scopeCount,
  brands,
}: CatalogViewProps) {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    ...(category ? [{ label: category.name }] : []),
  ];

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-14">
        <Container>
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                {category ? "Category" : "The Collection"}
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                {description}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm text-muted">
                <span className="text-2xl font-semibold text-charcoal">{scopeCount}</span>{" "}
                {scopeCount === 1 ? "product" : "products"} in this collection
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CategoryNavigation
        activeCategory={category?.slug}
        filters={filters}
        categories={categories}
      />

      <section className="bg-white py-10 sm:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <CatalogFilters
                  basePath={basePath}
                  filters={filters}
                  brands={brands}
                  idPrefix="desktop"
                />
              </div>
            </aside>

            <div>
              <details className="group border border-border bg-white lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    Filters and search
                  </span>
                  <span className="text-xs text-muted group-open:hidden">Open</span>
                  <span className="hidden text-xs text-muted group-open:inline">Close</span>
                </summary>
                <div className="border-t border-border p-4">
                  <CatalogFilters
                    basePath={basePath}
                    filters={filters}
                    brands={brands}
                    idPrefix="mobile"
                  />
                </div>
              </details>

              <div className="mt-6 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between lg:mt-0">
                <p className="text-sm text-muted">
                  Showing <span className="font-medium text-charcoal">{products.length}</span> of{" "}
                  {scopeCount} products
                </p>
                <CatalogSortSelect
                  value={filters.sort}
                  basePath={basePath}
                  filters={filters}
                />
              </div>

              {products.length > 0 ? (
                <div className="mt-7">
                  <ProductGrid products={products} />
                </div>
              ) : (
                <div className="mt-8 border border-border bg-warm/40 px-6 py-14 text-center">
                  <h2 className="text-2xl font-semibold tracking-tight text-charcoal">
                    No products match these filters
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                    Try a different search term, brand, or availability option to see more of the
                    ELEVARO demonstration catalogue.
                  </p>
                  <Link
                    href={buildCatalogHref(basePath, defaultCatalogFilters)}
                    scroll={false}
                    className="mt-6 inline-flex h-11 items-center justify-center bg-charcoal px-5 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
                  >
                    Clear all filters
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
