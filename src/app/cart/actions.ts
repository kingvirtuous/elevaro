"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/lib/auth/session";
import type { CartActionState } from "@/lib/commerce/action-state";
import {
  addToCart,
  clearCart,
  removeCartItem,
  updateCartItemQuantity,
} from "@/lib/commerce/cart";
import { addToCartSchema, cartQuantitySchema } from "@/lib/commerce/validation";

function readValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function addToCartAction(
  _previousState: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const parsed = addToCartSchema.safeParse({
    productId: readValue(formData, "productId"),
    quantity: readValue(formData, "quantity") || "1",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Unable to add this product.",
    };
  }

  try {
    const user = await getSessionUser();
    const { itemCount } = await addToCart(
      parsed.data.productId,
      parsed.data.quantity,
      user?.id,
    );

    revalidatePath("/", "layout");

    return {
      status: "success",
      message: "Added to your cart.",
      itemCount,
    };
  } catch (error) {
    console.error("addToCartAction failed", error);

    return {
      status: "error",
      message: "We could not add this product to your cart. Please try again.",
    };
  }
}

export async function updateCartItemAction(formData: FormData): Promise<void> {
  const parsed = cartQuantitySchema.safeParse({
    itemId: readValue(formData, "itemId"),
    quantity: readValue(formData, "quantity"),
  });

  if (!parsed.success) return;

  await updateCartItemQuantity(parsed.data.itemId, parsed.data.quantity);
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function removeCartItemAction(formData: FormData): Promise<void> {
  const itemId = readValue(formData, "itemId");

  if (!itemId) return;

  await removeCartItem(itemId);
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function clearCartAction(): Promise<void> {
  await clearCart();
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}
