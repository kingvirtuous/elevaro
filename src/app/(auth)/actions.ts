"use server";

import { redirect } from "next/navigation";
import {
  collectFieldErrors,
  safeRedirectPath,
  type AuthActionState,
} from "@/lib/auth/action-state";
import { AuthError, authenticateUser, registerUser } from "@/lib/auth/service";
import { createSession, destroySession } from "@/lib/auth/session";
import { loginSchema, registerSchema } from "@/lib/auth/validation";
import { clearCartSession, mergeCartForUser } from "@/lib/commerce/cart";

function readValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function loginAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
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

export async function logoutAction(): Promise<void> {
  // Keep the account cart in the database for the next sign-in, but detach
  // this browser from it so a guest on the same device starts fresh.
  await clearCartSession();
  await destroySession();
  redirect("/");
}
