import type { Metadata } from "next";
import { CheckCircle2, MailWarning, Search } from "lucide-react";
import { CustomerRoleControl } from "@/components/admin/CustomerRoleControl";
import { Button } from "@/components/ui/Button";
import { isAdminEmail, isProtectedAdminEmail } from "@/lib/auth/admin-access";
import { getSessionUser } from "@/lib/auth/session";
import { listAdminCustomers } from "@/lib/db/admin";
import { formatNgn } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customers",
  description: "Review ELEVARO customer accounts.",
};

interface AdminCustomersPageProps {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" });

function single(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function buildQuery(q: string, page: number): string {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));

  const queryString = params.toString();
  return queryString ? `/admin/customers?${queryString}` : "/admin/customers";
}

function roleLock(
  email: string,
  id: string,
  currentUserId: string | undefined,
): { locked: boolean; label?: string } {
  if (isProtectedAdminEmail(email)) return { locked: true, label: "Owner" };
  if (id === currentUserId) return { locked: true, label: "You" };
  if (isAdminEmail(email)) return { locked: true, label: "Managed" };

  return { locked: false };
}

export default async function AdminCustomersPage({ searchParams }: AdminCustomersPageProps) {
  const params = await searchParams;
  const query = single(params.q).trim();
  const page = Math.max(1, Number.parseInt(single(params.page) || "1", 10) || 1);

  const [customers, currentUser] = await Promise.all([
    listAdminCustomers({ query, page, perPage: 20 }),
    getSessionUser(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-charcoal">Customers</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          {customers.total} account{customers.total === 1 ? "" : "s"} registered.
        </p>
      </div>

      <form method="get" className="grid gap-3 border border-border bg-white p-4 sm:grid-cols-[1fr_auto]">
        <label className="flex items-center gap-2 border border-border px-3">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
          <span className="sr-only">Search customers</span>
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search by name or email"
            className="h-10 w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted/60"
          />
        </label>
        <Button type="submit" variant="secondary" size="md">
          Apply
        </Button>
      </form>

      <div className="overflow-x-auto border border-border bg-white">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-warm/60 text-xs tracking-[0.08em] text-muted uppercase">
              <th scope="col" className="px-4 py-3 font-semibold">
                Customer
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Verified
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Orders
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Total spent
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Joined
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Role
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {customers.items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted">
                  No customers match these filters.
                </td>
              </tr>
            ) : (
              customers.items.map((customer) => {
                const lock = roleLock(customer.email, customer.id, currentUser?.id);

                return (
                  <tr key={customer.id} className="align-middle">
                    <td className="px-4 py-3">
                      <p className="font-medium text-charcoal">{customer.name}</p>
                      <p className="text-xs text-muted">{customer.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      {customer.emailVerifiedAt ? (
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
                    </td>
                    <td className="px-4 py-3 text-muted">{customer.orderCount}</td>
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {formatNgn(customer.totalSpent)}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {dateFormatter.format(customer.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <CustomerRoleControl
                        userId={customer.id}
                        role={isAdminEmail(customer.email) ? "admin" : customer.role}
                        isSelf={customer.id === currentUser?.id}
                        locked={lock.locked}
                        lockLabel={lock.label}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {customers.pageCount > 1 ? (
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted">
            Page {customers.page} of {customers.pageCount}
          </p>
          <div className="flex gap-2">
            {customers.page > 1 ? (
              <Button href={buildQuery(query, customers.page - 1)} variant="secondary" size="sm">
                Previous
              </Button>
            ) : null}
            {customers.page < customers.pageCount ? (
              <Button href={buildQuery(query, customers.page + 1)} variant="secondary" size="sm">
                Next
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
