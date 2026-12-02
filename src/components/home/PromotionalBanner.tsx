import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function PromotionalBanner() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid overflow-hidden border border-border bg-charcoal text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              ELEVARO Experience
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Better technology. Better possibilities.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              Discover devices that help you work smarter, create freely and stay connected.
            </p>
            <div className="mt-8">
              <Button
                href="#new-arrivals"
                variant="secondary"
                className="border-white text-white hover:bg-white hover:text-charcoal"
              >
                Explore New Arrivals
              </Button>
            </div>
          </div>
          <div className="relative min-h-[320px] sm:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80"
              alt="Premium technology setup with modern electronics"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
