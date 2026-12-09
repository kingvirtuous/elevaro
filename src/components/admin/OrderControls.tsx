"use client";

import { useActionState } from "react";
import {
  updateOrderPaymentStatusAction,
  updateOrderStatusAction,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import {
  initialOrderActionState,
  type OrderActionState,
} from "@/lib/admin/action-state";
import type { OrderStatus, PaymentStatus } from "@/types/commerce";

interface OrderControlsProps {
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
}

const selectClass =
  "h-10 w-full border border-border bg-white px-3 text-sm text-charcoal outline-none transition focus:border-charcoal focus:ring-2 focus:ring-champagne/20";

function Feedback({ state }: { state: OrderActionState }) {
  if (state.status === "idle" || !state.message) return null;

  return (
    <p
      role="status"
      className={`mt-2 text-xs ${
        state.status === "success" ? "text-success" : "text-error"
      }`}
    >
      {state.message}
    </p>
  );
}

export function OrderControls({ orderNumber, status, paymentStatus }: OrderControlsProps) {
  const [statusState, statusAction, statusPending] = useActionState<OrderActionState, FormData>(
    updateOrderStatusAction,
    initialOrderActionState,
  );
  const [paymentState, paymentAction, paymentPending] = useActionState<
    OrderActionState,
    FormData
  >(updateOrderPaymentStatusAction, initialOrderActionState);

  return (
    <div className="space-y-6">
      <form action={statusAction}>
        <input type="hidden" name="orderNumber" value={orderNumber} />
        <label
          htmlFor="status"
          className="text-xs font-semibold tracking-[0.1em] text-muted uppercase"
        >
          Fulfilment status
        </label>
        <select id="status" name="status" defaultValue={status} className={`mt-1.5 ${selectClass}`}>
          <option value="processing">Processing</option>
          <option value="fulfilled">Fulfilled</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <p className="mt-1.5 text-xs leading-5 text-muted">
          Cancelling returns reserved stock. Reopening reserves it again.
        </p>
        <Button type="submit" size="sm" className="mt-3" disabled={statusPending}>
          {statusPending ? "Saving..." : "Update status"}
        </Button>
        <Feedback state={statusState} />
      </form>

      <form action={paymentAction} className="border-t border-border pt-5">
        <input type="hidden" name="orderNumber" value={orderNumber} />
        <label
          htmlFor="paymentStatus"
          className="text-xs font-semibold tracking-[0.1em] text-muted uppercase"
        >
          Payment status
        </label>
        <select
          id="paymentStatus"
          name="paymentStatus"
          defaultValue={paymentStatus}
          className={`mt-1.5 ${selectClass}`}
        >
          <option value="pending">Payment pending</option>
          <option value="paid">Paid</option>
        </select>
        <Button type="submit" variant="secondary" size="sm" className="mt-3" disabled={paymentPending}>
          {paymentPending ? "Saving..." : "Update payment"}
        </Button>
        <Feedback state={paymentState} />
      </form>
    </div>
  );
}
