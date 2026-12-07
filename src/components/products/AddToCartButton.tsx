"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Check, Loader2, ShoppingCart } from "lucide-react";
import { addToCartAction } from "@/app/cart/actions";
import { Button } from "@/components/ui/Button";
import {
  initialCartActionState,
  type CartActionState,
} from "@/lib/commerce/action-state";

interface AddToCartButtonProps {
  productId: string;
  quantity?: number;
  variant?: "full" | "compact";
  className?: string;
}

export function AddToCartButton({
  productId,
  quantity = 1,
  variant = "full",
  className = "",
}: AddToCartButtonProps) {
  const [state, formAction, isPending] = useActionState<CartActionState, FormData>(
    addToCartAction,
    initialCartActionState,
  );
  const added = state.status === "success";

  const hiddenFields = (
    <>
      <input type="hidden" name="productId" value={productId} />
      <input type="hidden" name="quantity" value={quantity} />
    </>
  );

  if (variant === "compact") {
    if (added) {
      return (
        <Link
          href="/cart"
          aria-label="Added to cart. View cart"
          className={`inline-flex h-9 w-9 items-center justify-center border border-success/30 bg-success/5 text-success transition hover:border-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${className}`.trim()}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
        </Link>
      );
    }

    return (
      <form action={formAction} className={className}>
        {hiddenFields}
        <button
          type="submit"
          disabled={isPending}
          aria-label="Add to cart"
          title={state.status === "error" ? state.message : "Add to cart"}
          className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted transition hover:border-charcoal hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </form>
    );
  }

  return (
    <div className={className}>
      <form action={formAction}>
        {hiddenFields}
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Adding...
            </>
          ) : added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Added to cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to cart
            </>
          )}
        </Button>
      </form>

      {state.status === "success" ? (
        <p role="status" className="mt-3 text-sm text-success">
          {state.message}{" "}
          <Link
            href="/cart"
            className="font-medium underline decoration-success/40 underline-offset-4 hover:text-charcoal"
          >
            View cart
          </Link>
        </p>
      ) : null}

      {state.status === "error" ? (
        <p role="alert" className="mt-3 text-sm text-error">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
