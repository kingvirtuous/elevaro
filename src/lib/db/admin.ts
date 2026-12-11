import { randomBytes, randomUUID } from "node:crypto";
import {
  and,
  asc,
  count,
  desc,
  eq,
  ilike,
  inArray,
  lte,
  ne,
  or,
  sum,
  type SQL,
} from "drizzle-orm";
import { getDb } from "@/db";
import { categories, orderItems, orders, products, users } from "@/db/schema";
import { toProduct } from "@/lib/db/catalog";
import type {
  AdminCustomer,
  AdminOrderListItem,
  AdminProduct,
  AdminProductInput,
  AdminStats,
  Paginated,
} from "@/types/admin";
import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/types/commerce";
import type { UserRole } from "@/types/auth";
import type { ProductAvailability } from "@/types/product";

const DEFAULT_PER_PAGE = 20;

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (character) => `\\${character}`);
}

function pageValue(value: number | undefined): number {
  return Math.max(1, Math.trunc(value ?? 1));
}

function pageCount(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage));
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export async function getAdminStats(): Promise<AdminStats> {
  const db = await getDb();

  const [revenueRow] = await db
    .select({ value: sum(orders.total) })
    .from(orders)
    .where(and(eq(orders.paymentStatus, "paid"), ne(orders.status, "cancelled")));
  const [orderRow] = await db.select({ value: count() }).from(orders);
  const [processingRow] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.status, "processing"));
  const [customerRow] = await db
    .select({ value: count() })
    .from(users)
    .where(eq(users.role, "customer"));
  const [productRow] = await db.select({ value: count() }).from(products);
  const [lowStockRow] = await db
    .select({ value: count() })
    .from(products)
    .where(lte(products.stock, 5));

  return {
    revenue: Number(revenueRow?.value ?? 0),
    orderCount: Number(orderRow?.value ?? 0),
    processingOrders: Number(processingRow?.value ?? 0),
    customerCount: Number(customerRow?.value ?? 0),
    productCount: Number(productRow?.value ?? 0),
    lowStockCount: Number(lowStockRow?.value ?? 0),
  };
}

export interface AdminOrderFilters {
  status?: OrderStatus | "all";
  query?: string;
  page?: number;
  perPage?: number;
}

export async function listAdminOrders(
  filters: AdminOrderFilters = {},
): Promise<Paginated<AdminOrderListItem>> {
  const db = await getDb();
  const page = pageValue(filters.page);
  const perPage = filters.perPage ?? DEFAULT_PER_PAGE;
  const conditions: SQL[] = [];

  if (filters.status && filters.status !== "all") {
    conditions.push(eq(orders.status, filters.status));
  }

  if (filters.query?.trim()) {
    const term = `%${escapeLike(filters.query.trim())}%`;
    const search = or(
      ilike(orders.orderNumber, term),
      ilike(orders.email, term),
      ilike(orders.fullName, term),
      ilike(orders.phone, term),
    );

    if (search) conditions.push(search);
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [totalRow] = await db.select({ value: count() }).from(orders).where(where);
  const total = Number(totalRow?.value ?? 0);

  const rows = await db
    .select()
    .from(orders)
    .where(where)
    .orderBy(desc(orders.createdAt))
    .limit(perPage)
    .offset((page - 1) * perPage);

  const counts = new Map<string, number>();

  if (rows.length > 0) {
    const itemRows = await db
      .select({ orderId: orderItems.orderId, quantity: orderItems.quantity })
      .from(orderItems)
      .where(
        inArray(
          orderItems.orderId,
          rows.map((row) => row.id),
        ),
      );

    for (const item of itemRows) {
      counts.set(item.orderId, (counts.get(item.orderId) ?? 0) + item.quantity);
    }
  }

  return {
    items: rows.map((row) => ({
      id: row.id,
      orderNumber: row.orderNumber,
      total: row.total,
      itemCount: counts.get(row.id) ?? 0,
      status: row.status as OrderStatus,
      paymentStatus: row.paymentStatus as PaymentStatus,
      paymentMethod: row.paymentMethod as PaymentMethod,
      email: row.email,
      fullName: row.fullName,
      createdAt: row.createdAt,
    })),
    total,
    page,
    pageCount: pageCount(total, perPage),
    perPage,
  };
}

export interface AdminCustomerFilters {
  query?: string;
  page?: number;
  perPage?: number;
}

export async function listAdminCustomers(
  filters: AdminCustomerFilters = {},
): Promise<Paginated<AdminCustomer>> {
  const db = await getDb();
  const page = pageValue(filters.page);
  const perPage = filters.perPage ?? DEFAULT_PER_PAGE;
  const term = filters.query?.trim();

  const where = term
    ? or(
        ilike(users.name, `%${escapeLike(term)}%`),
        ilike(users.email, `%${escapeLike(term)}%`),
      )
    : undefined;

  const [totalRow] = await db.select({ value: count() }).from(users).where(where);
  const total = Number(totalRow?.value ?? 0);

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      emailVerifiedAt: users.emailVerifiedAt,
      createdAt: users.createdAt,
      orderCount: count(orders.id),
      totalSpent: sum(orders.total),
    })
    .from(users)
    .leftJoin(
      orders,
      and(eq(orders.userId, users.id), ne(orders.status, "cancelled")),
    )
    .where(where)
    .groupBy(users.id)
    .orderBy(desc(users.createdAt))
    .limit(perPage)
    .offset((page - 1) * perPage);

  return {
    items: rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role as UserRole,
      emailVerifiedAt: row.emailVerifiedAt,
      createdAt: row.createdAt,
      orderCount: Number(row.orderCount ?? 0),
      totalSpent: Number(row.totalSpent ?? 0),
    })),
    total,
    page,
    pageCount: pageCount(total, perPage),
    perPage,
  };
}

export interface AdminProductFilters {
  query?: string;
  category?: string;
  availability?: ProductAvailability | "all";
}

export async function listAdminProducts(
  filters: AdminProductFilters = {},
): Promise<AdminProduct[]> {
  const db = await getDb();
  const conditions: SQL[] = [];
  const term = filters.query?.trim();

  if (term) {
    const search = or(
      ilike(products.name, `%${escapeLike(term)}%`),
      ilike(products.brand, `%${escapeLike(term)}%`),
      ilike(products.slug, `%${escapeLike(term)}%`),
    );

    if (search) conditions.push(search);
  }

  if (filters.category && filters.category !== "all") {
    conditions.push(eq(products.categorySlug, filters.category));
  }

  if (filters.availability && filters.availability !== "all") {
    conditions.push(eq(products.availability, filters.availability));
  }

  const rows = await db
    .select()
    .from(products)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(asc(products.name))
    .limit(200);

  return rows.map((row) => ({ ...toProduct(row), stock: row.stock }));
}

export async function getAdminProduct(id: string): Promise<AdminProduct | null> {
  const db = await getDb();
  const [row] = await db.select().from(products).where(eq(products.id, id)).limit(1);

  return row ? { ...toProduct(row), stock: row.stock } : null;
}

export async function listAdminCategories(): Promise<Array<{ slug: string; name: string }>> {
  const db = await getDb();
  const rows = await db
    .select({ slug: categories.slug, name: categories.name })
    .from(categories)
    .orderBy(asc(categories.sortOrder));

  return rows;
}

export async function createAdminProduct(
  input: AdminProductInput,
): Promise<{ id: string; slug: string }> {
  const db = await getDb();
  const id = `prod-${randomUUID()}`;
  const baseSlug = slugify(input.name) || slugify(id);
  const [existing] = await db
    .select({ id: products.id })
    .from(products)
    .where(eq(products.slug, baseSlug))
    .limit(1);
  const slug = existing ? `${baseSlug}-${randomBytes(2).toString("hex")}` : baseSlug;

  await db.insert(products).values({
    id,
    slug,
    name: input.name,
    brand: input.brand,
    categorySlug: input.categorySlug,
    categoryLabel: input.categoryLabel,
    description: input.description,
    price: input.price,
    originalPrice: input.originalPrice,
    currency: "NGN",
    images: input.images,
    rating: 0,
    reviewCount: 0,
    badge: input.badge,
    specifications: [],
    isFeatured: input.isFeatured,
    isNewArrival: input.isNewArrival,
    availability: input.availability,
    stock: input.stock,
  });

  return { id, slug };
}

export async function updateAdminProduct(
  id: string,
  input: AdminProductInput,
): Promise<void> {
  const db = await getDb();

  await db
    .update(products)
    .set({
      name: input.name,
      brand: input.brand,
      categorySlug: input.categorySlug,
      categoryLabel: input.categoryLabel,
      description: input.description,
      price: input.price,
      originalPrice: input.originalPrice,
      images: input.images,
      badge: input.badge,
      isFeatured: input.isFeatured,
      isNewArrival: input.isNewArrival,
      availability: input.availability,
      stock: input.stock,
      updatedAt: new Date(),
    })
    .where(eq(products.id, id));
}

export async function countAdminUsersByRole(role: UserRole): Promise<number> {
  const db = await getDb();
  const [row] = await db
    .select({ value: count() })
    .from(users)
    .where(eq(users.role, role));

  return Number(row?.value ?? 0);
}

export async function updateUserRole(userId: string, role: UserRole): Promise<boolean> {
  const db = await getDb();
  const [row] = await db
    .update(users)
    .set({ role })
    .where(eq(users.id, userId))
    .returning({ id: users.id });

  return Boolean(row);
}

export async function getAdminUserRole(
  userId: string,
): Promise<{ id: string; email: string; role: UserRole } | null> {
  const db = await getDb();
  const [row] = await db
    .select({ id: users.id, email: users.email, role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return row ? { ...row, role: row.role as UserRole } : null;
}
