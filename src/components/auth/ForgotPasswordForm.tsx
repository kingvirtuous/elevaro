"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPasswordAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";
import {
  initialPasswordResetRequestState,
  type PasswordResetRequestState,
} from "@/lib/auth/action-state";

const labelClass = "text-xs font-semibold tracking-[0.12em] text-muted uppercase";
const fieldClass =
  "mt-2 h-11 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted focus:border-charcoal focus:ring-2 focus:ring-champagne/20 aria-invalid:border-error";
const errorClass = "mt-1.5 text-xs text-error";

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState<
    PasswordResetRequestState,
    FormData
  >(forgotPasswordAction, initialPasswordResetRequestState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className={labelClass}>
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          aria-invalid={state.fieldErrors?.email ? "true" : "false"}
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          className={fieldClass}
        />
        {state.fieldErrors?.email ? (
          <p id="email-error" className={errorClass}>
            {state.fieldErrors.email[0]}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-muted">
            Enter the email address on your account and we&apos;ll send a reset link.
          </p>
        )}
      </div>

      {state.status === "error" && state.message ? (
        <p role="alert" className="border border-error/30 bg-error/5 px-3 py-2 text-sm text-error">
          {state.message}
        </p>
      ) : null}

      {state.status === "success" && state.message ? (
        <div className="border border-success/30 bg-success/5 px-3 py-2 text-sm text-success">
          <p>{state.message}</p>
          {state.devLink ? (
            <p className="mt-2 break-all text-xs leading-5 text-muted">
              Development link:{" "}
              <Link href={state.devLink} className="underline underline-offset-2">
                {state.devLink}
              </Link>
            </p>
          ) : null}
        </div>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Sending reset link..." : "Send reset link"}
      </Button>
    </form>
  );
}
