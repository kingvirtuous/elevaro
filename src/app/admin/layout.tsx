import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { AdminNav } from "@/components/admin/AdminNav";
import { Container } from "@/components/ui/Container";
import { requireAdminPage } from "@/lib/auth/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Admin Console",
    template: "%s | ELEVARO Admin",
  },
  robots: { index: false, follow: false },
};

interface AdminLayoutProps {
  children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const user = await requireAdminPage();

  return (
    <div className="min-h-screen bg-[#fbfbfa]">
      <div className="border-b border-charcoal/40 bg-charcoal">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-champagne uppercase">
                ELEVARO Admin
              </p>
              <p className="mt-1 text-sm text-white/70">Signed in as {user.email}</p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to store
            </Link>
          </div>
          <AdminNav />
        </Container>
      </div>

      <Container className="py-8 sm:py-10">{children}</Container>
    </div>
  );
}
