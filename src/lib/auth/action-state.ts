export interface AuthActionState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: {
    name?: string;
    email?: string;
  };
}

export const initialAuthState: AuthActionState = { status: "idle" };

export interface PasswordResetRequestState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: { email?: string };
  /** Only exposed outside production so local development can follow the link. */
  devLink?: string;
}

export const initialPasswordResetRequestState: PasswordResetRequestState = { status: "idle" };

export interface ResetPasswordState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

export const initialResetPasswordState: ResetPasswordState = { status: "idle" };

export interface VerificationState {
  status: "idle" | "success" | "error";
  message?: string;
  devLink?: string;
}

export const initialVerificationState: VerificationState = { status: "idle" };

export function collectFieldErrors(
  issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};

  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    (fieldErrors[key] ??= []).push(issue.message);
  }

  return fieldErrors;
}

/** Only allow same-origin relative paths for post-auth redirects. */
export function safeRedirectPath(value: FormDataEntryValue | null, fallback: string): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;

  return value;
}
