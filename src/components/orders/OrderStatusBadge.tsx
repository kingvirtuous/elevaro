import {
  orderStatusLabels,
  paymentStatusLabels,
} from "@/lib/commerce/constants";
import type { OrderStatus, PaymentStatus } from "@/types/commerce";

const statusStyles: Record<OrderStatus, string> = {
  processing: "border-warning/30 bg-warning/5 text-warning",
  fulfilled: "border-success/30 bg-success/5 text-success",
  cancelled: "border-error/30 bg-error/5 text-error",
};

const paymentStyles: Record<PaymentStatus, string> = {
  paid: "border-success/30 bg-success/5 text-success",
  pending: "border-warning/30 bg-warning/5 text-warning",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex border px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase ${statusStyles[status]}`}
    >
      {orderStatusLabels[status]}
    </span>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex border px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase ${paymentStyles[status]}`}
    >
      {paymentStatusLabels[status]}
    </span>
  );
}
