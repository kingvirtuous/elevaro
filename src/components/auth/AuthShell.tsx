import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  description: string;
  alternateText: string;
  alternateHref: string;
  alternateLabel: string;
  children: ReactNode;
}

const assurances = [
  "Embedded PostgreSQL storage with Drizzle ORM",
  "Hashed passwords and server-side sessions",
  "A storefront prepared for carts and orders",
];

export function AuthShell({
  eyebrow,
  title,
  description,
  alternateText,
  alternateHref,
  alternateLabel,
  children,
}: AuthShellProps) {
  return (
    <section className="bg-[#fbfbfa] py-12 sm:py-16">
      <Container>
        <div className="mx-auto grid max-w-6xl overflow-hidden border border-border bg-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden flex-col justify-between bg-charcoal p-10 text-white lg:flex">
            <div>
              <p className="text-sm font-semibold tracking-[0.28em] text-champagne uppercase">
                ELEVARO
              </p>
              <p className="mt-6 text-3xl font-semibold tracking-tight text-white">
                Technology, elevated.
              </p>
              <p className="mt-4 text-sm leading-7 text-white/70">
                A premium electronics storefront built in public, one production-minded phase at a
                time.
              </p>
            </div>

            <ul className="mt-12 space-y-4">
              {assurances.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/80">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{description}</p>

            <div className="mt-8">{children}</div>

            <p className="mt-8 border-t border-border pt-6 text-sm text-muted">
              {alternateText}{" "}
              <Link
                href={alternateHref}
                className="font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                {alternateLabel}
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
