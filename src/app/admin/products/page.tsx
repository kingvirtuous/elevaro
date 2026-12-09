import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { listAdminCategories, listAdminProducts } from "@/lib/db/admin";
import { formatNgn } from "@/lib/format";
import type { ProductAvailability } from "@/types/product";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description: "Manage the ELEVARO catalogue and inventory.",
};

interface AdminProductsPageProps {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    availability?: string | string[];
    saved?: string | string[];
  }>;
}

const availabilityLabels: Record<ProductAvailability, string> = {
  "in-stock": "In stock",
  limited: "Limited",
  "pre-order": "Pre-order",
};

function single(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function isAvailability(value: string): value is ProductAvailability | "all" {
  return value === "all" || value === "in-stock" || value === "limited" || value === "pre-order";
}

export default async function AdminProductsPage({ searchParams }: AdminProductsPageProps) {
  const params = await searchParams;
  const query = single(params.q).trim();
  const category = single(params.category) || "all";
  const availabilityValue = single(params.availability) || "all";
  const availability = isAvailability(availabilityValue) ? availabilityValue : "all";
  const saved = single(params.saved) === "1";

  const [products, categories] = await Promise.all([
    listAdminProducts({ query, category, availability }),
    listAdminCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Products</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            {products.length} product{products.length === 1 ? "" : "s"} in the catalogue.
          </p>
        </div>
        <Button href="/admin/products/new" size="md">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add product
        </Button>
      </div>

      {saved ? (
        <p className="flex items-center gap-2 border border-success/30 bg-success/5 px-4 py-3 text-sm text-success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Product saved successfully.
        </p>
      ) : null}

      <form
        method="get"
        className="grid gap-3 border border-border bg-white p-4 sm:grid-cols-[1fr_auto_auto_auto]"
      >
        <label className="flex items-center gap-2 border border-border px-3">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
          <span className="sr-only">Search products</span>
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search by name, brand, or slug"
            className="h-10 w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted/60"
          />
        </label>

        <select
          name="category"
          defaultValue={category}
          aria-label="Filter by category"
          className="h-10 border border-border bg-white px-3 text-sm text-charcoal outline-none focus:border-charcoal"
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          name="availability"
          defaultValue={availability}
          aria-label="Filter by availability"
          className="h-10 border border-border bg-white px-3 text-sm text-charcoal outline-none focus:border-charcoal"
        >
          <option value="all">All availability</option>
          <option value="in-stock">In stock</option>
          <option value="limited">Limited</option>
          <option value="pre-order">Pre-order</option>
        </select>

        <Button type="submit" variant="secondary" size="md">
          Apply
        </Button>
      </form>

      <div className="overflow-x-auto border border-border bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-warm/60 text-xs tracking-[0.08em] text-muted uppercase">
              <th scope="col" className="px-4 py-3 font-semibold">
                Product
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Category
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Price
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Stock
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Availability
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted">
                  No products match these filters.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="align-middle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden border border-border bg-warm">
                        {product.images[0] ? (
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="44px"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="block truncate font-medium text-charcoal transition hover:text-champagne"
                        >
                          {product.name}
                        </Link>
                        <p className="truncate text-xs text-muted">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted">{product.categoryLabel}</td>
                  <td className="px-4 py-3 font-medium text-charcoal">{formatNgn(product.price)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        product.stock <= 5
                          ? "font-semibold text-warning"
                          : "font-medium text-charcoal"
                      }
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {availabilityLabels[product.availability]}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="text-xs font-semibold tracking-[0.08em] text-charcoal uppercase underline decoration-border underline-offset-4 transition hover:text-champagne"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
