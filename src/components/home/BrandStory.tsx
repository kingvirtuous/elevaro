import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function BrandStory() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/4.8] overflow-hidden bg-warm sm:aspect-[4/4.2]">
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80"
                alt="Modern workspace with premium technology devices"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden border border-champagne/40 bg-white px-5 py-4 sm:block">
              <p className="text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
                ELEVARO
              </p>
              <p className="mt-1 text-sm text-charcoal">Technology, Elevated.</p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              Technology, Elevated.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              At ELEVARO, we believe technology should do more than serve a purpose. It should create
              possibilities, simplify everyday life and inspire new experiences. We&apos;re building a
              destination for people who appreciate thoughtful technology and a better way to discover it.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-muted">
              From essential devices to standout innovations, our focus is on a curated experience that
              feels premium, clear, and trustworthy.
            </p>
            <div className="mt-8">
              <Button href="#services" variant="secondary">
                Learn About Our Experience
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
