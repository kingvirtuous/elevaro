import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceHighlights } from "@/data/site";

export function ServiceHighlights() {
  return (
    <section id="services" className="border-y border-border bg-[#fcfcfb] py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Customer Experience"
          title="Designed Around Confidence"
          description="Every part of ELEVARO is being shaped to make discovering technology feel clear, considered, and dependable."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {serviceHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-border bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-warm text-charcoal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
