import type { ReactNode } from "react";
import { formatNgn } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/commerce/constants";
import type { CartTotals } from "@/types/commerce";

interface OrderTotalsProps {
  totals: CartTotals;
  children?: ReactNode;
}

export function OrderTotals({ totals, children }: OrderTotalsProps) {
  const progress =
    totals.subtotal >= FREE_SHIPPING_THRESHOLD
      ? 100
      : Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div>
      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-medium text-charcoal">{formatNgn(totals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Delivery</dt>
          <dd className="font-medium text-charcoal">
            {totals.shipping === 0 ? "Free" : formatNgn(totals.shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border pt-3">
          <dt className="text-base font-semibold text-charcoal">Total</dt>
          <dd className="text-base font-semibold text-charcoal">{formatNgn(totals.total)}</dd>
        </div>
      </dl>

      <div className="mt-5 border border-border bg-warm/50 p-4">
        {totals.freeShippingRemaining > 0 ? (
          <>
            <p className="text-xs leading-5 text-muted">
              Add <span className="font-semibold text-charcoal">{formatNgn(totals.freeShippingRemaining)}</span>{" "}
              more to unlock free delivery.
            </p>
            <div
              className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-border"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Progress towards free delivery"
            >
              <span
                className="block h-full rounded-full bg-champagne transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : (
          <p className="text-xs leading-5 text-success">
            You have unlocked free delivery on this order.
          </p>
        )}
      </div>

      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
