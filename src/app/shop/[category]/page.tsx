import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/shop/CatalogView";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import {
  filterCatalogProducts,
  getCategoryBySlug,
  getProductBrands,
  getProductsByCategory,
  parseCatalogFilters,
  type CatalogSearchParams,
} from "@/lib/catalog";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<CatalogSearchParams>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) return {};

  return {
    title: category.name,
    description: `${category.description} Explore ${category.name.toLowerCase()} in the ELEVARO demonstration catalogue.`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) notFound();

  const filters = parseCatalogFilters(await searchParams);
  const scopedProducts = getProductsByCategory(products, category.slug);
  const filteredProducts = filterCatalogProducts(scopedProducts, filters);
  const brands = getProductBrands(scopedProducts);

  return (
    <CatalogView
      title={category.name}
      description={category.description}
      category={category}
      basePath={`/shop/${category.slug}`}
      filters={filters}
      products={filteredProducts}
      scopeCount={scopedProducts.length}
      brands={brands}
    />
  );
}
