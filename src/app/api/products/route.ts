import { NextResponse } from "next/server";
import { isProductCategorySlug, parseCatalogFilters } from "@/lib/catalog";
import { countProductsFromDb, listProductsFromDb } from "@/lib/db/catalog";
import type { ProductCategorySlug } from "@/types/product";

export const dynamic = "force-dynamic";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function readInteger(value: string | null, fallback: number): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const filters = parseCatalogFilters(Object.fromEntries(url.searchParams.entries()));
    const categoryParam = url.searchParams.get("category") ?? "";
    const category: ProductCategorySlug | undefined = isProductCategorySlug(categoryParam)
      ? categoryParam
      : undefined;
    const limit = clamp(readInteger(url.searchParams.get("limit"), 24), 1, 100);
    const offset = clamp(readInteger(url.searchParams.get("offset"), 0), 0, 100_000);

    const [data, total] = await Promise.all([
      listProductsFromDb({ category, filters, limit, offset }),
      countProductsFromDb({ category, filters }),
    ]);

    return NextResponse.json({
      data,
      meta: {
        total,
        count: data.length,
        limit,
        offset,
        category: category ?? null,
        filters,
      },
    });
  } catch (error) {
    console.error("GET /api/products failed", error);
    return NextResponse.json({ error: "Unable to load products." }, { status: 500 });
  }
}
