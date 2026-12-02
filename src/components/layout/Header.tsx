"use client";

import { useState } from "react";
import { Menu, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SearchDialog } from "@/components/ui/SearchDialog";
import type { Product } from "@/types/product";
import { Logo } from "./Logo";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

interface HeaderProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Header({ products, onSelectProduct }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <Container className="flex h-[72px] items-center justify-between gap-4 sm:h-20">
          <Logo />
          <DesktopNavigation />
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              aria-label="Open search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchDialog
        key={searchOpen ? "search-open" : "search-closed"}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={products}
        onSelectProduct={onSelectProduct}
      />
    </>
  );
}
