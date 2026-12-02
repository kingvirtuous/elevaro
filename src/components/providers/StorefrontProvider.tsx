"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductQuickView } from "@/components/products/ProductQuickView";
import { SearchDialog } from "@/components/ui/SearchDialog";
import type { Product } from "@/types/product";

interface StorefrontContextValue {
  openSearch: () => void;
  openQuickView: (product: Product) => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

interface StorefrontProviderProps {
  products: Product[];
  children: React.ReactNode;
}

export function StorefrontProvider({ products, children }: StorefrontProviderProps) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openQuickView = useCallback((product: Product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const handleSelectProduct = useCallback(
    (product: Product) => {
      setSearchOpen(false);
      router.push(`/products/${product.slug}`);
    },
    [router],
  );

  const value = useMemo(() => ({ openSearch, openQuickView }), [openQuickView, openSearch]);

  return (
    <StorefrontContext.Provider value={value}>
      {children}
      <SearchDialog
        key={searchOpen ? "search-open" : "search-closed"}
        open={searchOpen}
        onClose={closeSearch}
        products={products}
        onSelectProduct={handleSelectProduct}
      />
      <ProductQuickView product={quickViewProduct} onClose={closeQuickView} />
    </StorefrontContext.Provider>
  );
}

export function useStorefront(): StorefrontContextValue {
  const context = useContext(StorefrontContext);

  if (!context) {
    throw new Error("useStorefront must be used within StorefrontProvider");
  }

  return context;
}
