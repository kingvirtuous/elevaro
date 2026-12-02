import { Container } from "@/components/ui/Container";
import { announcementMessage } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="border-b border-border bg-warm text-charcoal">
      <Container className="py-2.5 text-center">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase sm:text-xs">
          {announcementMessage}
        </p>
      </Container>
    </div>
  );
}
