import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { AuthShell } from "@/components/auth/AuthShell";
import { verifyEmailToken } from "@/lib/auth/email-verification";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verify Email",
  description: "Confirm your ELEVARO email address.",
};

interface VerifyEmailPageProps {
  searchParams: Promise<{ token?: string | string[]; status?: string | string[] }>;
}

export default async function VerifyEmailPage({ searchParams }: VerifyEmailPageProps) {
  const params = await searchParams;
  const tokenValue = Array.isArray(params.token) ? params.token[0] : params.token;
  const token = tokenValue?.trim() ?? "";

  const result = token ? await verifyEmailToken(token) : null;

  return (
    <AuthShell
      eyebrow="Email confirmation"
      title={result ? "Email confirmed" : "Unable to confirm"}
      description={
        result
          ? "Thanks for confirming your email address. Your ELEVARO account is now fully set up."
          : "We couldn't confirm this email address. The link may have already been used or has expired."
      }
      alternateText="Continue shopping?"
      alternateHref="/shop"
      alternateLabel="Browse the store"
    >
      <div className="flex items-start gap-3">
        {result ? (
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" aria-hidden="true" />
        ) : (
          <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-error" aria-hidden="true" />
        )}
        <div className="text-sm leading-7 text-muted">
          {result ? (
            <p>
              Your address <span className="font-medium text-charcoal">{result.email}</span> is
              verified. You can now return to your account.
            </p>
          ) : (
            <p>
              Request a new verification email from your{" "}
              <Link
                href="/account"
                className="font-medium text-charcoal underline decoration-border underline-offset-4 hover:text-champagne"
              >
                account page
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </AuthShell>
  );
}
