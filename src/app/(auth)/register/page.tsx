import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create an ELEVARO account to prepare for carts, orders, and saved details.",
};

export default async function RegisterPage() {
  const user = await getSessionUser();

  if (user) redirect("/account");

  return (
    <AuthShell
      eyebrow="Join ELEVARO"
      title="Create your account"
      description="Create a demonstration account to explore the account experience that future carts and orders will build on."
      alternateText="Already have an account?"
      alternateHref="/login"
      alternateLabel="Sign in"
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
