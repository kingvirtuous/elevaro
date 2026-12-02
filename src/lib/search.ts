import type { Product } from "@/types/product";

export function searchProducts(products: Product[], query: string): Product[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.brand,
      product.categoryLabel,
      product.description,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}
