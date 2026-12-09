"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";
import {
  initialResetPasswordState,
  type ResetPasswordState,
} from "@/lib/auth/action-state";

interface ResetPasswordFormProps {
  token: string;
}

const labelClass = "text-xs font-semibold tracking-[0.12em] text-muted uppercase";
const fieldClass =
  "mt-2 h-11 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted focus:border-charcoal focus:ring-2 focus:ring-champagne/20 aria-invalid:border-error";
const errorClass = "mt-1.5 text-xs text-error";

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const [state, formAction, isPending] = useActionState<ResetPasswordState, FormData>(
    resetPasswordAction,
    initialResetPasswordState,
  );

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />

      <div>
        <label htmlFor="password" className={labelClass}>
          New password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={state.fieldErrors?.password ? "true" : "false"}
          aria-describedby={state.fieldErrors?.password ? "password-error" : undefined}
          className={fieldClass}
        />
        {state.fieldErrors?.password ? (
          <p id="password-error" className={errorClass}>
            {state.fieldErrors.password[0]}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-muted">Use at least 8 characters.</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className={labelClass}>
          Confirm new password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={state.fieldErrors?.confirmPassword ? "true" : "false"}
          aria-describedby={
            state.fieldErrors?.confirmPassword ? "confirm-password-error" : undefined
          }
          className={fieldClass}
        />
        {state.fieldErrors?.confirmPassword ? (
          <p id="confirm-password-error" className={errorClass}>
            {state.fieldErrors.confirmPassword[0]}
          </p>
        ) : null}
      </div>

      {state.status === "error" && state.message ? (
        <p role="alert" className="border border-error/30 bg-error/5 px-3 py-2 text-sm text-error">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Updating password..." : "Update password"}
      </Button>
    </form>
  );
}
