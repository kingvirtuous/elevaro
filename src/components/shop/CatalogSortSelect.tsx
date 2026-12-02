"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  buildCatalogHref,
  catalogSortOptions,
  type CatalogFilters,
  type CatalogSort,
} from "@/lib/catalog";

interface CatalogSortSelectProps {
  value: CatalogSort;
  basePath: string;
  filters: CatalogFilters;
}

export function CatalogSortSelect({ value, basePath, filters }: CatalogSortSelectProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextSort = event.target.value as CatalogSort;
    const href = buildCatalogHref(basePath, filters, { sort: nextSort });

    startTransition(() => {
      router.push(href, { scroll: false });
    });
  };

  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span className="shrink-0">Sort by</span>
      <select
        value={value}
        onChange={handleChange}
        disabled={isPending}
        className="h-10 border border-border bg-white px-3 text-sm text-charcoal outline-none transition focus:border-charcoal focus:ring-2 focus:ring-champagne/20 disabled:opacity-60"
      >
        {catalogSortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
