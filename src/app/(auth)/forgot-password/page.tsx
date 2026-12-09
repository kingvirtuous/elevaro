import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Request a password reset link for your ELEVARO account.",
};

export default async function ForgotPasswordPage() {
  const user = await getSessionUser();

  if (user) redirect("/account");

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Forgot your password?"
      description="Enter your account email and we'll send you a secure link to choose a new password."
      alternateText="Remembered it?"
      alternateHref="/login"
      alternateLabel="Back to sign in"
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
