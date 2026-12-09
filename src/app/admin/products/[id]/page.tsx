import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminProduct, listAdminCategories } from "@/lib/db/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit Product",
  description: "Update a product in the ELEVARO catalogue.",
};

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getAdminProduct(id),
    listAdminCategories(),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-muted uppercase transition hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to products
          </Link>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal">
            {product.name}
          </h1>
          <p className="mt-2 text-sm leading-7 text-muted">Update product details and inventory.</p>
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-charcoal uppercase underline decoration-border underline-offset-4 transition hover:text-champagne"
        >
          View in store
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="border border-border bg-white p-5 sm:p-7">
        <ProductForm categories={categories} product={product} />
      </div>
    </div>
  );
}
