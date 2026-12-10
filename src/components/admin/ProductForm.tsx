"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { saveProductAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import {
  emptyProductFormValues,
  initialProductFormState,
  type ProductFormState,
  type ProductFormValues,
} from "@/lib/admin/action-state";
import type { AdminProduct } from "@/types/admin";

interface ProductFormProps {
  categories: Array<{ slug: string; name: string }>;
  product?: AdminProduct | null;
}

const labelClass = "text-xs font-semibold tracking-[0.1em] text-muted uppercase";
const fieldClass =
  "mt-1.5 h-11 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted/60 focus:border-charcoal focus:ring-2 focus:ring-champagne/20 aria-invalid:border-error";
const textareaClass =
  "mt-1.5 w-full border border-border bg-white px-3 py-2 text-sm text-charcoal outline-none transition placeholder:text-muted/60 focus:border-charcoal focus:ring-2 focus:ring-champagne/20 aria-invalid:border-error";
const errorClass = "mt-1.5 text-xs text-error";

function toValues(product: AdminProduct | null): ProductFormValues {
  if (!product) return emptyProductFormValues;

  return {
    name: product.name,
    brand: product.brand,
    categorySlug: product.category,
    description: product.description,
    price: String(product.price),
    originalPrice: product.originalPrice ? String(product.originalPrice) : "",
    image: product.images[0] ?? "",
    stock: String(product.stock),
    availability: product.availability,
    badge: product.badge ?? "",
    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,
  };
}

function FieldError({ messages, id }: { messages?: string[]; id: string }) {
  if (!messages || messages.length === 0) return null;

  return (
    <p id={id} className={errorClass}>
      {messages[0]}
    </p>
  );
}

export function ProductForm({ categories, product = null }: ProductFormProps) {
  const defaults = toValues(product);
  const [state, formAction, isPending] = useActionState<ProductFormState, FormData>(
    saveProductAction,
    initialProductFormState,
  );

  const values = state.values ?? defaults;
  const formKey = state.values ? JSON.stringify(state.values) : "initial";
  const fieldErrors = state.fieldErrors ?? {};

  return (
    <form key={formKey} action={formAction} className="space-y-6" noValidate>
      <input type="hidden" name="id" value={product?.id ?? ""} />

      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="border border-error/30 bg-error/5 px-3 py-2 text-sm text-error"
        >
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className={labelClass}>
            Product name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={values.name}
            aria-invalid={fieldErrors.name ? "true" : "false"}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.name} id="name-error" />
        </div>

        <div>
          <label htmlFor="brand" className={labelClass}>
            Brand
          </label>
          <input
            id="brand"
            name="brand"
            type="text"
            defaultValue={values.brand}
            aria-invalid={fieldErrors.brand ? "true" : "false"}
            aria-describedby={fieldErrors.brand ? "brand-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.brand} id="brand-error" />
        </div>

        <div>
          <label htmlFor="categorySlug" className={labelClass}>
            Category
          </label>
          <select
            id="categorySlug"
            name="categorySlug"
            defaultValue={values.categorySlug}
            aria-invalid={fieldErrors.categorySlug ? "true" : "false"}
            aria-describedby={fieldErrors.categorySlug ? "category-error" : undefined}
            className={fieldClass}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          <FieldError messages={fieldErrors.categorySlug} id="category-error" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className={labelClass}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={values.description}
            aria-invalid={fieldErrors.description ? "true" : "false"}
            aria-describedby={fieldErrors.description ? "description-error" : undefined}
            className={textareaClass}
          />
          <FieldError messages={fieldErrors.description} id="description-error" />
        </div>

        <div>
          <label htmlFor="price" className={labelClass}>
            Price (₦)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            defaultValue={values.price}
            aria-invalid={fieldErrors.price ? "true" : "false"}
            aria-describedby={fieldErrors.price ? "price-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.price} id="price-error" />
        </div>

        <div>
          <label htmlFor="originalPrice" className={labelClass}>
            Original price (₦, optional)
          </label>
          <input
            id="originalPrice"
            name="originalPrice"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            defaultValue={values.originalPrice}
            aria-invalid={fieldErrors.originalPrice ? "true" : "false"}
            aria-describedby={fieldErrors.originalPrice ? "original-price-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.originalPrice} id="original-price-error" />
        </div>

        <div>
          <label htmlFor="stock" className={labelClass}>
            Stock
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            defaultValue={values.stock}
            aria-invalid={fieldErrors.stock ? "true" : "false"}
            aria-describedby={fieldErrors.stock ? "stock-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.stock} id="stock-error" />
        </div>

        <div>
          <label htmlFor="availability" className={labelClass}>
            Availability
          </label>
          <select
            id="availability"
            name="availability"
            defaultValue={values.availability}
            className={fieldClass}
          >
            <option value="in-stock">In stock</option>
            <option value="limited">Limited</option>
            <option value="pre-order">Pre-order</option>
          </select>
        </div>

        <div>
          <label htmlFor="badge" className={labelClass}>
            Badge (optional)
          </label>
          <select id="badge" name="badge" defaultValue={values.badge} className={fieldClass}>
            <option value="">No badge</option>
            <option value="New">New</option>
            <option value="Featured">Featured</option>
            <option value="Limited">Limited</option>
          </select>
        </div>

        <div>
          <label htmlFor="image" className={labelClass}>
            Image path or URL
          </label>
          <input
            id="image"
            name="image"
            type="text"
            defaultValue={values.image}
            placeholder="/images/products/example.jpg or https://..."
            aria-invalid={fieldErrors.image ? "true" : "false"}
            aria-describedby={fieldErrors.image ? "image-error" : undefined}
            className={fieldClass}
          />
          <FieldError messages={fieldErrors.image} id="image-error" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5 border border-border bg-warm/40 px-4 py-3">
        <label className="flex items-center gap-2 text-sm text-charcoal">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={values.isFeatured}
            className="h-4 w-4 accent-charcoal"
          />
          Featured product
        </label>
        <label className="flex items-center gap-2 text-sm text-charcoal">
          <input
            type="checkbox"
            name="isNewArrival"
            defaultChecked={values.isNewArrival}
            className="h-4 w-4 accent-charcoal"
          />
          New arrival
        </label>
      </div>

      {values.image ? (
        <div className="flex items-center gap-3 border border-border bg-white p-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-border bg-warm">
            <Image
              src={values.image}
              alt="Product image preview"
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
          <p className="text-xs leading-5 text-muted">
            Image preview. Use a local public path (like /images/products/example.jpg) or a
            full https:// image URL.
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="md" disabled={isPending}>
          {isPending ? "Saving..." : product ? "Save changes" : "Create product"}
        </Button>
        <Link
          href="/admin/products"
          className="text-sm font-medium text-muted underline decoration-border underline-offset-4 transition hover:text-charcoal"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
