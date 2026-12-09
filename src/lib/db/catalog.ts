import { and, asc, count, desc, eq, ilike, ne, notInArray, or, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, products } from "@/db/schema";
import type { CatalogFilters, CatalogSort } from "@/lib/catalog";
import type {
  Category,
  Product,
  ProductAvailability,
  ProductCategorySlug,
} from "@/types/product";

const productBadges = ["New", "Featured", "Limited"] as const;

type ProductBadge = (typeof productBadges)[number];

function isProductBadge(value: string | null): value is ProductBadge {
  return value !== null && productBadges.includes(value as ProductBadge);
}

function toCategory(row: typeof categories.$inferSelect): Category {
  return {
    id: row.id,
    slug: row.slug as ProductCategorySlug,
    name: row.name,
    description: row.description,
    image: row.image,
    href: `/shop/${row.slug}`,
  };
}

export function toProduct(row: typeof products.$inferSelect): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.categorySlug as ProductCategorySlug,
    categoryLabel: row.categoryLabel,
    description: row.description,
    price: row.price,
    originalPrice: row.originalPrice ?? undefined,
    currency: "NGN",
    images: Array.isArray(row.images) ? row.images : [],
    rating: Number(row.rating),
    reviewCount: row.reviewCount,
    badge: isProductBadge(row.badge) ? row.badge : undefined,
    specifications: Array.isArray(row.specifications) ? row.specifications : [],
    isFeatured: row.isFeatured,
    isNewArrival: row.isNewArrival,
    availability: row.availability as ProductAvailability,
    stock: row.stock,
  };
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (character) => `\\${character}`);
}

function sortColumns(sort: CatalogSort) {
  switch (sort) {
    case "newest":
      return [desc(products.isNewArrival), desc(products.rating)];
    case "price-asc":
      return [asc(products.price), asc(products.name)];
    case "price-desc":
      return [desc(products.price), asc(products.name)];
    case "rating":
      return [desc(products.rating), desc(products.reviewCount)];
    case "featured":
    default:
      return [desc(products.isFeatured), desc(products.rating), desc(products.reviewCount)];
  }
}

interface ProductQueryOptions {
  category?: ProductCategorySlug;
  filters?: CatalogFilters;
}

function buildConditions({ category, filters }: ProductQueryOptions): SQL[] {
  const conditions: SQL[] = [];

  if (category) {
    conditions.push(eq(products.categorySlug, category));
  }

  if (filters?.brand) {
    conditions.push(eq(products.brand, filters.brand));
  }

  if (filters && filters.availability !== "all") {
    conditions.push(eq(products.availability, filters.availability));
  }

  if (filters?.query) {
    const term = `%${escapeLike(filters.query)}%`;
    const search = or(
      ilike(products.name, term),
      ilike(products.brand, term),
      ilike(products.categoryLabel, term),
      ilike(products.description, term),
    );

    if (search) conditions.push(search);
  }

  return conditions;
}

function whereClause(conditions: SQL[]) {
  return conditions.length > 0 ? and(...conditions) : undefined;
}

export async function listCategoriesFromDb(): Promise<Category[]> {
  const db = await getDb();
  const rows = await db.select().from(categories).orderBy(asc(categories.sortOrder));

  return rows.map(toCategory);
}

export async function getCategoryFromDb(slug: string): Promise<Category | undefined> {
  const db = await getDb();
  const rows = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);

  return rows[0] ? toCategory(rows[0]) : undefined;
}

export async function listProductsFromDb(
  options: ProductQueryOptions & { limit?: number; offset?: number } = {},
): Promise<Product[]> {
  const db = await getDb();
  const conditions = buildConditions(options);

  const rows = await db
    .select()
    .from(products)
    .where(whereClause(conditions))
    .orderBy(...sortColumns(options.filters?.sort ?? "featured"))
    .limit(options.limit ?? 100)
    .offset(options.offset ?? 0);

  return rows.map(toProduct);
}

export async function countProductsFromDb(options: ProductQueryOptions = {}): Promise<number> {
  const db = await getDb();
  const conditions = buildConditions(options);
  const [result] = await db
    .select({ value: count() })
    .from(products)
    .where(whereClause(conditions));

  return Number(result?.value ?? 0);
}

export async function getProductFromDb(slug: string): Promise<Product | undefined> {
  const db = await getDb();
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);

  return rows[0] ? toProduct(rows[0]) : undefined;
}

export async function getProductByIdFromDb(id: string): Promise<Product | undefined> {
  const db = await getDb();
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);

  return rows[0] ? toProduct(rows[0]) : undefined;
}

export async function listProductBrandsFromDb(
  category?: ProductCategorySlug,
): Promise<string[]> {
  const db = await getDb();
  const rows = await db
    .selectDistinct({ brand: products.brand })
    .from(products)
    .where(category ? eq(products.categorySlug, category) : undefined)
    .orderBy(asc(products.brand));

  return rows.map((row) => row.brand);
}

export async function listRelatedProductsFromDb(
  product: Product,
  limit = 4,
): Promise<Product[]> {
  const db = await getDb();
  const sameCategory = await db
    .select()
    .from(products)
    .where(
      and(
        eq(products.categorySlug, product.category),
        ne(products.id, product.id),
      ),
    )
    .orderBy(...sortColumns("featured"))
    .limit(limit);

  if (sameCategory.length >= limit) {
    return sameCategory.map(toProduct);
  }

  const collectedIds = sameCategory.map((row) => row.id);
  const remaining = limit - sameCategory.length;
  const crossCategory = await db
    .select()
    .from(products)
    .where(
      and(
        ne(products.id, product.id),
        ne(products.categorySlug, product.category),
        collectedIds.length > 0 ? notInArray(products.id, collectedIds) : undefined,
      ),
    )
    .orderBy(...sortColumns("featured"))
    .limit(remaining);

  return [...sameCategory, ...crossCategory].map(toProduct);
}
