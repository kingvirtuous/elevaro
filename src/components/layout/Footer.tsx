import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { footerGroups, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-white pt-16 pb-8 sm:pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo showTagline />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              ELEVARO is a premium electronics destination for people who value thoughtful technology,
              refined design, and a better way to discover everyday innovation.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm text-muted transition hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  aria-label={`${link.label} (placeholder social link)`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">Social links are placeholders and not yet configured.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold tracking-[0.08em] text-charcoal uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ELEVARO. All rights reserved.</p>
          <p>Demonstration storefront for portfolio purposes.</p>
        </div>
      </Container>
    </footer>
  );
}
