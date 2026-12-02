import type { Metadata } from "next";
import { CatalogView } from "@/components/shop/CatalogView";
import { products } from "@/data/products";
import {
  filterCatalogProducts,
  getProductBrands,
  parseCatalogFilters,
  type CatalogSearchParams,
} from "@/lib/catalog";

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
  const filteredProducts = filterCatalogProducts(products, filters);
  const brands = getProductBrands(products);

  return (
    <CatalogView
      title="Shop All Technology"
      description="Explore thoughtfully selected electronics across phones, computing, audio, gaming, wearables, and home entertainment."
      basePath="/shop"
      filters={filters}
      products={filteredProducts}
      scopeCount={products.length}
      brands={brands}
    />
  );
}
