import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product, ProductAvailability, ProductCategorySlug } from "@/types/product";
import { searchProducts } from "./search";

export const catalogSortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest arrivals" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
] as const;

export type CatalogSort = (typeof catalogSortOptions)[number]["value"];

export type CatalogAvailability = "all" | ProductAvailability;

export const catalogAvailabilityOptions: Array<{
  value: CatalogAvailability;
  label: string;
}> = [
  { value: "all", label: "All availability" },
  { value: "in-stock", label: "In stock" },
  { value: "limited", label: "Limited availability" },
  { value: "pre-order", label: "Pre-order" },
];

export interface CatalogFilters {
  query: string;
  brand: string;
  availability: CatalogAvailability;
  sort: CatalogSort;
}

export const defaultCatalogFilters: CatalogFilters = {
  query: "",
  brand: "",
  availability: "all",
  sort: "featured",
};

export type CatalogSearchParams = Record<string, string | string[] | undefined>;

function getSingleParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function isCatalogSort(value: string): value is CatalogSort {
  return catalogSortOptions.some((option) => option.value === value);
}

function isCatalogAvailability(value: string): value is CatalogAvailability {
  return catalogAvailabilityOptions.some((option) => option.value === value);
}

export function parseCatalogFilters(searchParams: CatalogSearchParams): CatalogFilters {
  const sort = getSingleParam(searchParams.sort);
  const availability = getSingleParam(searchParams.availability);

  return {
    query: getSingleParam(searchParams.q).trim(),
    brand: getSingleParam(searchParams.brand).trim(),
    availability: isCatalogAvailability(availability) ? availability : "all",
    sort: isCatalogSort(sort) ? sort : "featured",
  };
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(
  productList: Product[],
  category: ProductCategorySlug,
): Product[] {
  return productList.filter((product) => product.category === category);
}

export function getProductBrands(productList: Product[]): string[] {
  return Array.from(new Set(productList.map((product) => product.brand))).sort((a, b) =>
    a.localeCompare(b),
  );
}

export function filterCatalogProducts(
  productList: Product[],
  filters: CatalogFilters,
): Product[] {
  const searched = filters.query ? searchProducts(productList, filters.query) : productList;

  const filtered = searched.filter((product) => {
    const matchesBrand = !filters.brand || product.brand === filters.brand;
    const matchesAvailability =
      filters.availability === "all" || product.availability === filters.availability;
    return matchesBrand && matchesAvailability;
  });

  return sortCatalogProducts(filtered, filters.sort);
}

export function sortCatalogProducts(productList: Product[], sort: CatalogSort): Product[] {
  const sorted = [...productList];

  switch (sort) {
    case "newest":
      return sorted.sort(
        (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || b.rating - a.rating,
      );
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "featured":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          b.rating - a.rating ||
          b.reviewCount - a.reviewCount,
      );
  }
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const otherProducts = products.filter((item) => item.id !== product.id);
  const sameCategory = otherProducts.filter((item) => item.category === product.category);
  const otherCategories = otherProducts.filter((item) => item.category !== product.category);

  return [
    ...sortCatalogProducts(sameCategory, "featured"),
    ...sortCatalogProducts(otherCategories, "featured"),
  ].slice(0, limit);
}

export function buildCatalogHref(
  basePath: string,
  filters: CatalogFilters,
  overrides: Partial<CatalogFilters> = {},
): string {
  const nextFilters = { ...filters, ...overrides };
  const params = new URLSearchParams();

  if (nextFilters.query.trim()) params.set("q", nextFilters.query.trim());
  if (nextFilters.brand) params.set("brand", nextFilters.brand);
  if (nextFilters.availability !== "all") {
    params.set("availability", nextFilters.availability);
  }
  if (nextFilters.sort !== "featured") params.set("sort", nextFilters.sort);

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

export function getAvailabilityLabel(availability: ProductAvailability): string {
  switch (availability) {
    case "limited":
      return "Limited availability";
    case "pre-order":
      return "Available for pre-order";
    case "in-stock":
    default:
      return "In stock";
  }
}
