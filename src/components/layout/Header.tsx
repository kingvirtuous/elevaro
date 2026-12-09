"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingCart, UserRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import type { AuthUser } from "@/types/auth";
import { Logo } from "./Logo";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

interface HeaderProps {
  user: AuthUser | null;
  cartCount: number;
}

export function Header({ user, cartCount }: HeaderProps) {
  const { openSearch } = useStorefront();
  const [mobileOpen, setMobileOpen] = useState(false);
  const accountHref = user ? "/account" : "/login";
  const accountLabel = user ? `Account: ${user.name}` : "Sign in";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <Container className="flex h-[72px] items-center justify-between gap-4 sm:h-20">
          <Logo />
          <DesktopNavigation isAdmin={user?.role === "admin"} />
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href={accountHref}
              className="inline-flex h-10 items-center gap-2 rounded-sm px-2 text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:px-3"
              aria-label={accountLabel}
            >
              <UserRound className="h-5 w-5" aria-hidden="true" />
              <span className="hidden text-sm font-medium sm:inline">
                {user ? user.name.split(" ")[0] : "Sign in"}
              </span>
            </Link>
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              aria-label="Open search"
              aria-haspopup="dialog"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm text-charcoal transition hover:bg-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              aria-label={
                cartCount > 0 ? `Cart, ${cartCount} item${cartCount === 1 ? "" : "s"}` : "Cart"
              }
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-semibold leading-none text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </Link>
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

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        user={user}
        cartCount={cartCount}
      />
    </>
  );
}
