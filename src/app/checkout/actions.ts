"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { collectFieldErrors } from "@/lib/auth/action-state";
import { getSessionUser } from "@/lib/auth/session";
import type { CheckoutActionState } from "@/lib/commerce/action-state";
import { getCartSummary } from "@/lib/commerce/cart";
import { createOrderFromCart, OrderConflictError } from "@/lib/commerce/orders";
import { checkoutSchema } from "@/lib/commerce/validation";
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

export async function placeOrderAction(
  _previousState: CheckoutActionState,
  formData: FormData,
): Promise<CheckoutActionState> {
  const limit = checkRateLimit(`checkout:${await actionIp()}`, rateLimits.checkout);

  if (!limit.allowed) {
    return {
      status: "error",
      message: retryAfterMessage(limit),
    };
  }

  const values = {
    fullName: readValue(formData, "fullName"),
    email: readValue(formData, "email"),
    phone: readValue(formData, "phone"),
    addressLine1: readValue(formData, "addressLine1"),
    addressLine2: readValue(formData, "addressLine2"),
    city: readValue(formData, "city"),
    state: readValue(formData, "state"),
    postalCode: readValue(formData, "postalCode"),
    country: readValue(formData, "country") || "Nigeria",
    paymentMethod: readValue(formData, "paymentMethod"),
  };

  const parsed = checkoutSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted delivery details.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
      values: {
        ...values,
        paymentMethod:
          values.paymentMethod === "pay-on-delivery" ? "pay-on-delivery" : "card",
      },
    };
  }

  const cart = await getCartSummary();

  if (!cart.id || cart.items.length === 0) {
    return {
      status: "error",
      message: "Your cart is empty. Add a product before checking out.",
    };
  }

  let orderNumber: string;

  try {
    const user = await getSessionUser();
    const order = await createOrderFromCart({
      cart,
      customer: parsed.data,
      paymentMethod: parsed.data.paymentMethod,
      userId: user?.id,
    });

    orderNumber = order.orderNumber;
  } catch (error) {
    if (error instanceof OrderConflictError) {
      return {
        status: "error",
        message: error.message,
        values: parsed.data,
      };
    }

    console.error("placeOrderAction failed", error);

    return {
      status: "error",
      message: "We could not place your order. Please try again.",
      values: parsed.data,
    };
  }

  revalidatePath("/", "layout");
  redirect(`/orders/${orderNumber}?placed=1`);
}
