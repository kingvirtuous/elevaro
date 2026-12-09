"use server";

import { redirect } from "next/navigation";
import {
  collectFieldErrors,
  safeRedirectPath,
  type AuthActionState,
  type PasswordResetRequestState,
  type ResetPasswordState,
  type VerificationState,
} from "@/lib/auth/action-state";
import { sendVerificationEmail } from "@/lib/auth/email-verification";
import { resetPasswordWithToken, requestPasswordReset } from "@/lib/auth/password-reset";
import { AuthError, authenticateUser, registerUser } from "@/lib/auth/service";
import { createSession, destroySession, getSessionUser } from "@/lib/auth/session";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/lib/auth/validation";
import { clearCartSession, mergeCartForUser } from "@/lib/commerce/cart";
import {
  actionIp,
  checkRateLimit,
  rateLimits,
  retryAfterMessage,
} from "@/lib/rate-limit";

function readValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const ip = await actionIp();
  const limit = checkRateLimit(`login:${ip}`, rateLimits.login);

  if (!limit.allowed) {
    return {
      status: "error",
      message: retryAfterMessage(limit),
    };
  }

  const email = readValue(formData, "email");
  const parsed = loginSchema.safeParse({
    email,
    password: readValue(formData, "password"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
      values: { email },
    };
  }

  const user = await authenticateUser(parsed.data.email, parsed.data.password);

  if (!user) {
    return {
      status: "error",
      message: "Invalid email or password.",
      fieldErrors: { password: ["Check your email and password, then try again."] },
      values: { email },
    };
  }

  await createSession(user.id);
  await mergeCartForUser(user.id);
  redirect(safeRedirectPath(formData.get("next"), "/account"));
}

export async function registerAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const ip = await actionIp();
  const limit = checkRateLimit(`register:${ip}`, rateLimits.register);

  if (!limit.allowed) {
    return {
      status: "error",
      message: retryAfterMessage(limit),
    };
  }

  const name = readValue(formData, "name");
  const email = readValue(formData, "email");
  const parsed = registerSchema.safeParse({
    name,
    email,
    password: readValue(formData, "password"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
      values: { name, email },
    };
  }

  try {
    const user = await registerUser(parsed.data);
    await createSession(user.id);
    await mergeCartForUser(user.id);

    try {
      await sendVerificationEmail(user);
    } catch (error) {
      console.error("Verification email failed", error);
    }
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        status: "error",
        message: error.message,
        fieldErrors: { email: [error.message] },
        values: { name, email },
      };
    }

    console.error("Registration failed", error);

    return {
      status: "error",
      message: "We could not create your account. Please try again.",
      values: { name, email },
    };
  }

  redirect("/account");
}

export async function forgotPasswordAction(
  _previousState: PasswordResetRequestState,
  formData: FormData,
): Promise<PasswordResetRequestState> {
  const ip = await actionIp();
  const limit = checkRateLimit(`forgot-password:${ip}`, rateLimits.passwordReset);

  if (!limit.allowed) {
    return { status: "error", message: retryAfterMessage(limit) };
  }

  const email = readValue(formData, "email");
  const parsed = forgotPasswordSchema.safeParse({ email });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted field.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
      values: { email },
    };
  }

  try {
    const request = await requestPasswordReset(parsed.data.email);

    return {
      status: "success",
      message:
        "If an account exists for that email address, a password reset link is on its way.",
      values: { email },
      devLink: !isProduction() && request ? request.url : undefined,
    };
  } catch (error) {
    console.error("Password reset request failed", error);

    return {
      status: "error",
      message: "We could not start a password reset. Please try again.",
      values: { email },
    };
  }
}

export async function resetPasswordAction(
  _previousState: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const ip = await actionIp();
  const limit = checkRateLimit(`reset-password:${ip}`, rateLimits.passwordReset);

  if (!limit.allowed) {
    return { status: "error", message: retryAfterMessage(limit) };
  }

  const token = readValue(formData, "token");
  const parsed = resetPasswordSchema.safeParse({
    password: readValue(formData, "password"),
    confirmPassword: readValue(formData, "confirmPassword"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
    };
  }

  try {
    const updated = await resetPasswordWithToken(token, parsed.data.password);

    if (!updated) {
      return {
        status: "error",
        message: "This reset link is invalid or has expired. Request a new one.",
      };
    }
  } catch (error) {
    console.error("Password reset failed", error);

    return {
      status: "error",
      message: "We could not reset your password. Please try again.",
    };
  }

  redirect("/login?reset=1");
}

export async function resendVerificationAction(
  _previousState: VerificationState,
  _formData: FormData,
): Promise<VerificationState> {
  const user = await getSessionUser();

  if (!user) {
    return { status: "error", message: "Sign in to verify your email address." };
  }

  if (user.emailVerifiedAt) {
    return { status: "success", message: "Your email address is already verified." };
  }

  const ip = await actionIp();
  const limit = checkRateLimit(
    `verify-email:${user.id}:${ip}`,
    rateLimits.resendVerification,
  );

  if (!limit.allowed) {
    return { status: "error", message: retryAfterMessage(limit) };
  }

  try {
    const { delivered, url } = await sendVerificationEmail(user);

    return {
      status: "success",
      message: delivered
        ? "Verification email sent. Check your inbox."
        : "Verification link generated. Check the server log for the link in development.",
      devLink: !isProduction() ? url : undefined,
    };
  } catch (error) {
    console.error("Verification email failed", error);

    return {
      status: "error",
      message: "We could not send the verification email. Please try again.",
    };
  }
}

export async function logoutAction(): Promise<void> {
  // Keep the account cart in the database for the next sign-in, but detach
  // this browser from it so a guest on the same device starts fresh.
  await clearCartSession();
  await destroySession();
  redirect("/");
}
