"use client";

import { useActionState } from "react";
import { resendVerificationAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";
import {
  initialVerificationState,
  type VerificationState,
} from "@/lib/auth/action-state";

export function VerifyEmailResend() {
  const [state, formAction, isPending] = useActionState<VerificationState, FormData>(
    resendVerificationAction,
    initialVerificationState,
  );

  return (
    <div className="mt-4">
      <form action={formAction}>
        <Button type="submit" variant="secondary" size="sm" disabled={isPending}>
          {isPending ? "Sending..." : "Resend verification email"}
        </Button>
      </form>

      {state.status === "success" && state.message ? (
        <div className="mt-3 text-xs leading-6 text-success">
          <p>{state.message}</p>
          {state.devLink ? (
            <p className="mt-1 break-all text-muted">
              Development link:{" "}
              <a href={state.devLink} className="underline underline-offset-2">
                {state.devLink}
              </a>
            </p>
          ) : null}
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <p role="alert" className="mt-3 text-xs text-error">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
