"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";
import { initialAuthState, type AuthActionState } from "@/lib/auth/action-state";

interface AuthFormProps {
  mode: "login" | "register";
  next?: string;
}

const labelClass = "text-xs font-semibold tracking-[0.12em] text-muted uppercase";
const fieldClass =
  "mt-2 h-11 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none transition placeholder:text-muted focus:border-charcoal focus:ring-2 focus:ring-champagne/20 aria-invalid:border-error";
const errorClass = "mt-1.5 text-xs text-error";

export function AuthForm({ mode, next }: AuthFormProps) {
  const isRegister = mode === "register";
  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(
    isRegister ? registerAction : loginAction,
    initialAuthState,
  );

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {next ? <input type="hidden" name="next" value={next} /> : null}

      {isRegister ? (
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={state.values?.name}
            aria-invalid={state.fieldErrors?.name ? "true" : "false"}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
            className={fieldClass}
          />
          {state.fieldErrors?.name ? (
            <p id="name-error" className={errorClass}>
              {state.fieldErrors.name[0]}
            </p>
          ) : null}
        </div>
      ) : null}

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
        ) : null}
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          {isRegister ? null : (
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-charcoal underline decoration-border underline-offset-4 transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
            >
              Forgot password?
            </Link>
          )}
        </div>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          aria-invalid={state.fieldErrors?.password ? "true" : "false"}
          aria-describedby={state.fieldErrors?.password ? "password-error" : undefined}
          className={fieldClass}
        />
        {state.fieldErrors?.password ? (
          <p id="password-error" className={errorClass}>
            {state.fieldErrors.password[0]}
          </p>
        ) : isRegister ? (
          <p className="mt-1.5 text-xs text-muted">Use at least 8 characters.</p>
        ) : null}
      </div>

      {state.message ? (
        <p
          role="alert"
          className="border border-error/30 bg-error/5 px-3 py-2 text-sm text-error"
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending
          ? isRegister
            ? "Creating account..."
            : "Signing in..."
          : isRegister
            ? "Create account"
            : "Sign in"}
      </Button>
    </form>
  );
}
