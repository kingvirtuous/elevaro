import Link from "next/link";
import { Search } from "lucide-react";
import {
  buildCatalogHref,
  catalogAvailabilityOptions,
  defaultCatalogFilters,
  type CatalogFilters as CatalogFilterState,
} from "@/lib/catalog";

interface CatalogFiltersProps {
  basePath: string;
  filters: CatalogFilterState;
  brands: string[];
  idPrefix: string;
}

const filterLinkBase =
  "flex w-full items-center justify-between gap-3 py-2 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne";

export function CatalogFilters({
  basePath,
  filters,
  brands,
  idPrefix,
}: CatalogFiltersProps) {
  const hasFilters =
    Boolean(filters.query) ||
    Boolean(filters.brand) ||
    filters.availability !== "all" ||
    filters.sort !== "featured";

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold tracking-[0.08em] text-charcoal uppercase">
          Filter catalogue
        </h2>
        {hasFilters ? (
          <Link
            href={buildCatalogHref(basePath, defaultCatalogFilters)}
            scroll={false}
            className="text-xs font-medium text-muted underline decoration-border underline-offset-4 transition hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            Reset
          </Link>
        ) : null}
      </div>

      <form action={basePath} method="get" className="mt-6">
        {filters.brand ? <input type="hidden" name="brand" value={filters.brand} /> : null}
        {filters.availability !== "all" ? (
          <input type="hidden" name="availability" value={filters.availability} />
        ) : null}
        {filters.sort !== "featured" ? (
          <input type="hidden" name="sort" value={filters.sort} />
        ) : null}
        <label
          htmlFor={`${idPrefix}-search`}
          className="text-xs font-semibold tracking-[0.14em] text-muted uppercase"
        >
          Search
        </label>
        <div className="mt-3 flex">
          <input
            id={`${idPrefix}-search`}
            type="search"
            name="q"
            defaultValue={filters.query}
            placeholder="Search products"
            className="h-10 min-w-0 flex-1 border border-r-0 border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted focus:border-charcoal focus:ring-2 focus:ring-champagne/20"
          />
          <button
            type="submit"
            aria-label="Search catalogue"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal bg-charcoal text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {filters.query ? (
          <Link
            href={buildCatalogHref(basePath, filters, { query: "" })}
            scroll={false}
            className="mt-2 inline-block text-xs text-muted underline decoration-border underline-offset-4 transition hover:text-charcoal"
          >
            Clear search
          </Link>
        ) : null}
      </form>

      <fieldset className="mt-7 border-t border-border pt-6">
        <legend className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
          Brand
        </legend>
        <div className="mt-3 space-y-1">
          <Link
            href={buildCatalogHref(basePath, filters, { brand: "" })}
            scroll={false}
            aria-current={!filters.brand ? "true" : undefined}
            className={`${filterLinkBase} ${
              !filters.brand ? "font-medium text-charcoal" : "text-muted hover:text-charcoal"
            }`}
          >
            <span>All brands</span>
          </Link>
          {brands.map((brand) => {
            const active = filters.brand === brand;

            return (
              <Link
                key={brand}
                href={buildCatalogHref(basePath, filters, { brand })}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={`${filterLinkBase} ${
                  active ? "font-medium text-charcoal" : "text-muted hover:text-charcoal"
                }`}
              >
                <span>{brand}</span>
                <span
                  className={`h-2 w-2 rounded-full ${active ? "bg-champagne" : "bg-border"}`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7 border-t border-border pt-6">
        <legend className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
          Availability
        </legend>
        <div className="mt-3 space-y-1">
          {catalogAvailabilityOptions.map((option) => {
            const active = filters.availability === option.value;

            return (
              <Link
                key={option.value}
                href={buildCatalogHref(basePath, filters, { availability: option.value })}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={`${filterLinkBase} ${
                  active ? "font-medium text-charcoal" : "text-muted hover:text-charcoal"
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`h-2 w-2 rounded-full ${active ? "bg-champagne" : "bg-border"}`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
