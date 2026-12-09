"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard } from "lucide-react";
import { navItems } from "@/data/site";

interface DesktopNavigationProps {
  isAdmin?: boolean;
}

function isNavItemActive(href: string, pathname: string): boolean {
  if (href.includes("?") || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  if (href === "/shop") {
    return pathname === "/shop" || pathname.startsWith("/shop/") || pathname.startsWith("/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNavigation({ isAdmin = false }: DesktopNavigationProps) {
  const pathname = usePathname();
  const adminActive = pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
      {navItems.map((item) => {
        const active = isNavItemActive(item.href, pathname);

        return (
          <Link
            key={item.href + item.label}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`text-sm font-medium transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 ${
              active ? "text-charcoal" : "text-muted"
            }`}
          >
            {item.label}
          </Link>
        );
      })}

      {isAdmin ? (
        <Link
          href="/admin"
          aria-current={adminActive ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 border-l border-border pl-8 text-sm font-medium transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 ${
            adminActive ? "text-charcoal" : "text-muted"
          }`}
        >
          <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
          Admin
        </Link>
      ) : null}
    </nav>
  );
}
