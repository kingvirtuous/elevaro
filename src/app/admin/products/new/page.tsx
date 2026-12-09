import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { listAdminCategories } from "@/lib/db/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Product",
  description: "Add a new product to the ELEVARO catalogue.",
};

export default async function NewProductPage() {
  const categories = await listAdminCategories();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-muted uppercase transition hover:text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to products
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal">Add product</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          Create a product listing with pricing, inventory, and merchandising details.
        </p>
      </div>

      <div className="border border-border bg-white p-5 sm:p-7">
        {categories.length === 0 ? (
          <p className="text-sm text-muted">
            No categories are available yet. Seed the database before adding products.
          </p>
        ) : (
          <ProductForm categories={categories} />
        )}
      </div>
    </div>
  );
}
