import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="bg-[#fbfbfa] py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.24em] text-champagne uppercase">
            404 — Page not found
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
            This page is outside the collection.
          </h1>
          <p className="mt-5 text-base leading-7 text-muted">
            The page you are looking for may have moved, or the product or category is not part of
            the current ELEVARO demonstration catalogue.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center bg-charcoal px-6 text-sm font-medium text-white transition hover:bg-[#2a2a2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
            >
              Browse the shop
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center border border-charcoal px-6 text-sm font-medium text-charcoal transition hover:bg-charcoal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Return home
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
