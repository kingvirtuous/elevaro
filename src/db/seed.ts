import { count } from "drizzle-orm";
import { categories as seedCategories } from "../data/categories";
import { products as seedProducts } from "../data/products";
import type { Database } from ".";
import { categories, products } from "./schema";

async function seedCategoryRows(db: Database): Promise<void> {
  const [result] = await db.select({ value: count() }).from(categories);

  if (Number(result?.value ?? 0) > 0) return;

  await db
    .insert(categories)
    .values(
      seedCategories.map((category, index) => ({
        id: category.id,
        slug: category.slug,
        name: category.name,
        description: category.description,
        image: category.image,
        sortOrder: index,
      })),
    )
    .onConflictDoNothing();
}

async function seedProductRows(db: Database): Promise<void> {
  const [result] = await db.select({ value: count() }).from(products);

  if (Number(result?.value ?? 0) > 0) return;

  await db
    .insert(products)
    .values(
      seedProducts.map((product) => ({
        id: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        categorySlug: product.category,
        categoryLabel: product.categoryLabel,
        description: product.description,
        price: product.price,
        originalPrice: product.originalPrice ?? null,
        currency: product.currency,
        images: product.images,
        rating: product.rating,
        reviewCount: product.reviewCount,
        badge: product.badge ?? null,
        specifications: product.specifications,
        isFeatured: product.isFeatured,
        isNewArrival: product.isNewArrival,
        availability: product.availability,
        stock: product.stock ?? 20,
      })),
    )
    .onConflictDoNothing();
}

/**
 * Seeds the demonstration catalogue on first run only. Existing rows are left
 * untouched so user-created data is never overwritten.
 */
export async function seedDatabase(db: Database): Promise<void> {
  await seedCategoryRows(db);
  await seedProductRows(db);
}
