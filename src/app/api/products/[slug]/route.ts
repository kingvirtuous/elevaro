import { NextResponse } from "next/server";
import { getProductFromDb } from "@/lib/db/catalog";

export const dynamic = "force-dynamic";

interface ProductRouteProps {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, { params }: ProductRouteProps) {
  try {
    const { slug } = await params;
    const product = await getProductFromDb(slug);

    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({ data: product });
  } catch (error) {
    console.error("GET /api/products/[slug] failed", error);
    return NextResponse.json({ error: "Unable to load the product." }, { status: 500 });
  }
}
