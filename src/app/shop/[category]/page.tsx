import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/shop/CatalogView";
import { parseCatalogFilters, type CatalogSearchParams } from "@/lib/catalog";
import {
  countProductsFromDb,
  getCategoryFromDb,
  listCategoriesFromDb,
  listProductBrandsFromDb,
  listProductsFromDb,
} from "@/lib/db/catalog";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<CatalogSearchParams>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategoryFromDb(slug);

  if (!category) return {};

  return {
    title: category.name,
    description: `${category.description} Explore ${category.name.toLowerCase()} in the ELEVARO demonstration catalogue.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = await getCategoryFromDb(slug);

  if (!category) notFound();

  const filters = parseCatalogFilters(await searchParams);

  const [filteredProducts, scopeCount, brands, categories] = await Promise.all([
    listProductsFromDb({ category: category.slug, filters }),
    countProductsFromDb({ category: category.slug }),
    listProductBrandsFromDb(category.slug),
    listCategoriesFromDb(),
  ]);

  return (
    <CatalogView
      title={category.name}
      description={category.description}
      category={category}
      categories={categories}
      basePath={`/shop/${category.slug}`}
      filters={filters}
      products={filteredProducts}
      scopeCount={scopeCount}
      brands={brands}
    />
  );
}
