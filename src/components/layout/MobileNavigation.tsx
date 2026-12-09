"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingCart, UserRound, X } from "lucide-react";
import { navItems } from "@/data/site";
import type { AuthUser } from "@/types/auth";
import { Logo } from "./Logo";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  user: AuthUser | null;
  cartCount: number;
}

function isNavItemActive(href: string, pathname: string): boolean {
  if (href.includes("?") || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  if (href === "/shop") {
    return pathname === "/shop" || pathname.startsWith("/shop/") || pathname.startsWith("/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNavigation({ open, onClose, user, cartCount }: MobileNavigationProps) {
  const pathname = usePathname();
  const accountHref = user ? "/account" : "/login";
  const accountLabel = user ? "My account" : "Sign in";

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-charcoal/20 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!open}
        className={`absolute top-0 right-0 h-full w-[min(340px,100vw)] border-l border-border bg-white px-6 py-6 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-muted transition hover:bg-warm hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-12 flex flex-col" aria-label="Mobile primary">
          {navItems.map((item) => {
            const active = isNavItemActive(item.href, pathname);

            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`border-b border-border py-4 text-base font-medium transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                  active ? "text-charcoal" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/cart"
            onClick={onClose}
            className="flex items-center gap-2 border-b border-border py-4 text-base font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Cart
            {cartCount > 0 ? (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-champagne px-1.5 text-[11px] font-semibold leading-none text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            ) : null}
          </Link>
          <Link
            href={accountHref}
            onClick={onClose}
            className="flex items-center gap-2 border-b border-border py-4 text-base font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            {user ? `My account (${user.name.split(" ")[0]})` : accountLabel}
          </Link>
          {user?.role === "admin" ? (
            <Link
              href="/admin"
              onClick={onClose}
              className="flex items-center gap-2 border-b border-border py-4 text-base font-medium text-charcoal transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              Admin console
            </Link>
          ) : null}
        </nav>
        <p className="mt-10 text-sm leading-6 text-muted">
          Premium electronics, thoughtfully curated for how you live, work, and play.
        </p>
      </aside>
    </div>
  );
}
