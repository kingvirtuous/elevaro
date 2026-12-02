import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#fbfbfa]">
      <Container className="grid min-h-[calc(100svh-112px)] items-center gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="relative z-10 lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.24em] text-champagne uppercase">
            The Future of Everyday Technology
          </p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl lg:text-[4rem] lg:leading-[0.98]">
            Technology that moves you forward.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            Discover thoughtfully selected electronics, from everyday essentials to the technology
            that transforms how you work, create and connect.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#featured-products" size="lg">
              Explore Collection
            </Button>
            <Button href="#new-arrivals" variant="secondary" size="lg">
              Discover What&apos;s New
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-6 border-t border-border pt-6 text-sm text-muted">
            <div>
              <p className="font-semibold text-charcoal">Curated</p>
              <p className="mt-1">Premium tech selection</p>
            </div>
            <div className="h-10 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="font-semibold text-charcoal">Nigeria</p>
              <p className="mt-1">Designed for the local market</p>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative mx-auto max-w-[720px]">
            <div className="absolute -top-6 -left-6 hidden h-24 w-24 border border-champagne/40 lg:block" aria-hidden="true" />
            <div className="relative aspect-[4/4.5] overflow-hidden bg-warm sm:aspect-[5/4] lg:aspect-[4/4.6]">
              <Image
                src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1600&q=80"
                alt="Premium consumer electronics arranged in a clean studio setting"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="absolute right-4 bottom-4 bg-white/95 p-4 shadow-sm backdrop-blur sm:right-6 sm:bottom-6 sm:p-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-champagne uppercase">
                ELEVARO Selection
              </p>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-charcoal">
                Devices chosen for performance, design, and everyday impact.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
