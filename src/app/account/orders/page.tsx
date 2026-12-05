import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { OrderHistoryList } from "@/components/orders/OrderHistoryList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getSessionUser } from "@/lib/auth/session";
import { listOrdersForUser } from "@/lib/commerce/orders";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order history",
  description: "Review your past ELEVARO orders and their delivery status.",
};

export default async function AccountOrdersPage() {
  const user = await getSessionUser();

  if (!user) redirect("/login?next=/account/orders");

  const orders = await listOrdersForUser(user.id);

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "My account", href: "/account" },
              { label: "Orders" },
            ]}
          />
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Account
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                Order history
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                {orders.length > 0
                  ? `You have placed ${orders.length} ${orders.length === 1 ? "order" : "orders"} with ELEVARO.`
                  : "Your completed ELEVARO orders will be listed here."}
              </p>
            </div>
            <Link
              href="/account"
              className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Back to account
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <OrderHistoryList orders={orders} />
        </Container>
      </section>
    </>
  );
}
