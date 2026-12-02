import { navItems } from "@/data/site";

export function DesktopNavigation() {
  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
      {navItems.map((item) => (
        <a
          key={item.href + item.label}
          href={item.href}
          className="text-sm font-medium text-muted transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
