import type { ProductAvailability, ProductCategorySlug } from "@/types/product";

export const productCategorySlugs = [
  "phones-tablets",
  "computers-laptops",
  "audio-accessories",
  "gaming",
  "wearables",
  "tv-home-electronics",
] as const satisfies readonly ProductCategorySlug[];

export function isProductCategorySlug(value: string): value is ProductCategorySlug {
  return (productCategorySlugs as readonly string[]).includes(value);
}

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
