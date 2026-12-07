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
          <div className="hidden flex-col justify-center bg-charcoal p-10 text-white lg:flex">
            <div>
              <p className="text-sm font-semibold tracking-[0.28em] text-champagne uppercase">
                ELEVARO
              </p>
              <p className="mt-6 text-3xl font-semibold tracking-tight text-white">
                Technology, elevated.
              </p>
              <p className="mt-4 text-sm leading-7 text-white/70">
                Thoughtfully selected technology for everyday life.
              </p>
            </div>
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
