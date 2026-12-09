import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { validatePasswordResetToken } from "@/lib/auth/password-reset";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Choose a New Password",
  description: "Set a new password for your ELEVARO account.",
};

interface ResetPasswordPageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const tokenValue = Array.isArray(params.token) ? params.token[0] : params.token;
  const token = tokenValue?.trim() ?? "";
  const valid = token ? await validatePasswordResetToken(token) : false;

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Choose a new password"
      description="Pick a strong password you haven't used before. Resetting your password will sign out any other active sessions."
      alternateText="Need a fresh link?"
      alternateHref="/forgot-password"
      alternateLabel="Request another reset"
    >
      {valid ? (
        <ResetPasswordForm token={token} />
      ) : (
        <div className="border border-error/30 bg-error/5 px-4 py-4 text-sm leading-7 text-error">
          <p>This reset link is invalid or has expired.</p>
          <Link
            href="/forgot-password"
            className="mt-3 inline-flex font-medium underline underline-offset-4"
          >
            Request a new reset link
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
