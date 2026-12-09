import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CheckCircle2,
  LayoutDashboard,
  LogOut,
  MailWarning,
  ShieldCheck,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";
import { VerifyEmailResend } from "@/components/auth/VerifyEmailResend";
import { OrderHistoryList } from "@/components/orders/OrderHistoryList";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getSessionUser } from "@/lib/auth/session";
import { listOrdersForUser } from "@/lib/commerce/orders";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your ELEVARO account details.",
};

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "long" });

export default async function AccountPage() {
  const user = await getSessionUser();

  if (!user) redirect("/login?next=/account");

  const recentOrders = await listOrdersForUser(user.id, 3);

  const firstName = user.name.split(" ")[0] ?? user.name;
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <>
      <section className="border-b border-border bg-[#fbfbfa] py-10 sm:py-14">
        <Container>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "My account" }]} />
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
                Account
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                Welcome back, {firstName}.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                Manage your account, review recent orders, and keep track of your ELEVARO purchases.
              </p>
            </div>
            <form action={logoutAction}>
              <Button type="submit" variant="secondary" size="md">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </Button>
            </form>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
            <aside className="h-fit border border-border bg-white p-6">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal text-xl font-semibold text-white"
                aria-hidden="true"
              >
                {initials || "E"}
              </div>
              <p className="mt-5 text-lg font-semibold text-charcoal">{user.name}</p>
              <p className="mt-1 text-sm text-muted">{user.email}</p>
              <p className="mt-4 inline-flex border border-border bg-warm px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-charcoal uppercase">
                {user.role === "admin" ? "Administrator" : "Customer account"}
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 border border-border bg-warm px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase">
                {user.emailVerifiedAt ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    <span className="text-success">Email verified</span>
                  </>
                ) : (
                  <>
                    <MailWarning className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
                    <span className="text-warning">Email unverified</span>
                  </>
                )}
              </p>
              <p className="mt-5 text-xs leading-6 text-muted">
                Member since {dateFormatter.format(user.createdAt)}
              </p>
              {user.role === "admin" ? (
                <Link
                  href="/admin"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-charcoal px-3 py-2 text-xs font-semibold tracking-[0.1em] text-charcoal uppercase transition hover:bg-charcoal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Admin console
                </Link>
              ) : null}
            </aside>

            <div className="space-y-6">
              <div className="border border-border bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <UserRound className="h-5 w-5 text-champagne" aria-hidden="true" />
                  <h2 className="text-lg font-semibold tracking-tight text-charcoal">
                    Profile details
                  </h2>
                </div>
                <dl className="mt-6 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                  <div className="border-b border-border py-4">
                    <dt className="text-xs tracking-[0.1em] text-muted uppercase">Full name</dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal">{user.name}</dd>
                  </div>
                  <div className="border-b border-border py-4">
                    <dt className="text-xs tracking-[0.1em] text-muted uppercase">Email</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-charcoal">
                      {user.email}
                      {user.emailVerifiedAt ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-warning">
                          <MailWarning className="h-3.5 w-3.5" aria-hidden="true" />
                          Unverified
                        </span>
                      )}
                    </dd>
                  </div>
                  <div className="border-b border-border py-4">
                    <dt className="text-xs tracking-[0.1em] text-muted uppercase">Account type</dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal">
                      {user.role === "admin" ? "Administrator" : "Customer"}
                    </dd>
                  </div>
                  <div className="border-b border-border py-4">
                    <dt className="text-xs tracking-[0.1em] text-muted uppercase">Joined</dt>
                    <dd className="mt-1 text-sm font-medium text-charcoal">
                      {dateFormatter.format(user.createdAt)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-border bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="h-5 w-5 text-champagne" aria-hidden="true" />
                    <h2 className="text-lg font-semibold tracking-tight text-charcoal">
                      Recent orders
                    </h2>
                  </div>
                  {recentOrders.length > 0 ? (
                    <Link
                      href="/account/orders"
                      className="text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                    >
                      View all orders
                    </Link>
                  ) : null}
                </div>
                <div className="mt-5">
                  <OrderHistoryList orders={recentOrders} />
                </div>
              </div>

              <div className="border border-border bg-warm/40 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-champagne" aria-hidden="true" />
                  <h2 className="text-lg font-semibold tracking-tight text-charcoal">
                    Email verification
                  </h2>
                </div>
                {user.emailVerifiedAt ? (
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Your email address is verified. We&apos;ll use it for order updates, receipts, and
                    account security notices.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      Verify your email address to secure your account and make sure you receive
                      order updates and receipts.
                    </p>
                    <VerifyEmailResend />
                  </>
                )}
              </div>

              <div className="border border-border bg-warm/40 p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-champagne" aria-hidden="true" />
                  <h2 className="text-lg font-semibold tracking-tight text-charcoal">
                    Session security
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Your account is protected by a secure session. Always sign out when you&apos;re
                  finished on a shared device.
                </p>
                <Link
                  href="/shop"
                  className="mt-5 inline-flex text-sm font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
