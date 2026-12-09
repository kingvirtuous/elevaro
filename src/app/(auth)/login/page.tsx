import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your ELEVARO account.",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string | string[]; reset?: string | string[] }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const user = await getSessionUser();

  if (user) redirect("/account");

  const params = await searchParams;
  const nextValue = Array.isArray(params.next) ? params.next[0] : params.next;
  const next =
    nextValue && nextValue.startsWith("/") && !nextValue.startsWith("//")
      ? nextValue
      : undefined;
  const resetValue = Array.isArray(params.reset) ? params.reset[0] : params.reset;
  const justReset = resetValue === "1";

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to ELEVARO"
      description="Access your account details and keep your storefront experience in one place."
      alternateText="New to ELEVARO?"
      alternateHref="/register"
      alternateLabel="Create an account"
    >
      {justReset ? (
        <p className="mb-5 border border-success/30 bg-success/5 px-3 py-2 text-sm text-success">
          Your password has been updated. Sign in with your new password.
        </p>
      ) : null}
      <AuthForm mode="login" next={next} />
    </AuthShell>
  );
}
