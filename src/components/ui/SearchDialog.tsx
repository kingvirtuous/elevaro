"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import type { Product } from "@/types/product";
import { formatNgn } from "@/lib/format";
import { searchProducts } from "@/lib/search";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function SearchDialog({
  open,
  onClose,
  products,
  onSelectProduct,
}: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchProducts(products, query), [products, query]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-charcoal/30 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      onClick={onClose}
    >
      <div
        className="mx-auto mt-16 w-[min(720px,calc(100%-2rem))] rounded-sm border border-border bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5">
          <Search className="h-5 w-5 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search products, brands, or categories"
            className="h-11 w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted sm:text-base"
            aria-label="Search products"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-muted transition hover:bg-warm hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-3 sm:p-4">
          {query.trim() === "" ? (
            <p className="px-2 py-8 text-center text-sm text-muted">
              Start typing to search the ELEVARO demonstration catalogue.
            </p>
          ) : results.length === 0 ? (
            <p className="px-2 py-8 text-center text-sm text-muted">
              No products found for &quot;{query}&quot;. Try another keyword.
            </p>
          ) : (
            <ul className="space-y-2">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex w-full items-center gap-4 rounded-sm border border-transparent p-2 text-left transition hover:border-border hover:bg-warm/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-warm">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs tracking-[0.12em] text-muted uppercase">
                        {product.brand}
                      </p>
                      <p className="truncate text-sm font-medium text-charcoal sm:text-base">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted">{product.categoryLabel}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-charcoal">
                      {formatNgn(product.price)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs text-muted">
            Search the ELEVARO demonstration catalogue.
          </p>
          <Link
            href={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop"}
            onClick={onClose}
            className="inline-flex items-center gap-2 font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            {query.trim() ? "View all matching products" : "Browse the full shop"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
