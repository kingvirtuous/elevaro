import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import {
  removeCartItemAction,
  updateCartItemAction,
} from "@/app/cart/actions";
import { formatNgn } from "@/lib/format";
import { MAX_ITEM_QUANTITY } from "@/lib/commerce/constants";
import type { CartLine } from "@/types/commerce";

interface CartLineItemProps {
  item: CartLine;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { product } = item;

  return (
    <div className="flex gap-4 border-b border-border py-6 first:pt-0 last:border-b-0 last:pb-0">
      <Link
        href={`/products/${product.slug}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden border border-border bg-warm sm:h-28 sm:w-28"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="112px"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
              {product.brand}
            </p>
            <h3 className="mt-1 text-base font-semibold leading-snug tracking-tight text-charcoal">
              <Link
                href={`/products/${product.slug}`}
                className="transition hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                {product.name}
              </Link>
            </h3>
            <p className="mt-1 text-xs text-muted">{product.categoryLabel}</p>
          </div>
          <p className="hidden shrink-0 text-base font-semibold text-charcoal sm:block">
            {formatNgn(item.lineTotal)}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="inline-flex items-center border border-border">
            <form action={updateCartItemAction}>
              <input type="hidden" name="itemId" value={item.itemId} />
              <input type="hidden" name="quantity" value={item.quantity - 1} />
              <button
                type="submit"
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity of ${product.name}`}
                className="inline-flex h-9 w-9 items-center justify-center text-muted transition hover:bg-warm hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>

            <span
              className="inline-flex h-9 min-w-9 items-center justify-center border-x border-border px-2 text-sm font-medium text-charcoal"
              aria-label={`Quantity: ${item.quantity}`}
            >
              {item.quantity}
            </span>

            <form action={updateCartItemAction}>
              <input type="hidden" name="itemId" value={item.itemId} />
              <input
                type="hidden"
                name="quantity"
                value={Math.min(item.quantity + 1, MAX_ITEM_QUANTITY)}
              />
              <button
                type="submit"
                disabled={item.quantity >= MAX_ITEM_QUANTITY}
                aria-label={`Increase quantity of ${product.name}`}
                className="inline-flex h-9 w-9 items-center justify-center text-muted transition hover:bg-warm hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-base font-semibold text-charcoal sm:hidden">
              {formatNgn(item.lineTotal)}
            </p>
            <form action={removeCartItemAction}>
              <input type="hidden" name="itemId" value={item.itemId} />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
