import type { Metadata } from "next";
import { CatalogView } from "@/components/shop/CatalogView";
import { parseCatalogFilters, type CatalogSearchParams } from "@/lib/catalog";
import {
  countProductsFromDb,
  listCategoriesFromDb,
  listProductBrandsFromDb,
  listProductsFromDb,
} from "@/lib/db/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Technology",
  description:
    "Explore the complete ELEVARO demonstration catalogue of premium phones, laptops, audio, gaming, wearables, and home electronics.",
};

interface ShopPageProps {
  searchParams: Promise<CatalogSearchParams>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const filters = parseCatalogFilters(await searchParams);

  const [filteredProducts, scopeCount, brands, categories] = await Promise.all([
    listProductsFromDb({ filters }),
    countProductsFromDb(),
    listProductBrandsFromDb(),
    listCategoriesFromDb(),
  ]);

  return (
    <CatalogView
      title="Shop All Technology"
      description="Explore thoughtfully selected electronics across phones, computing, audio, gaming, wearables, and home entertainment."
      basePath="/shop"
      filters={filters}
      products={filteredProducts}
      scopeCount={scopeCount}
      brands={brands}
      categories={categories}
    />
  );
}
