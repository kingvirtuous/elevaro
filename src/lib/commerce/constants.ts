import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/types/commerce";

/** Whole-naira flat delivery fee applied below the free-shipping threshold. */
export const SHIPPING_FLAT_RATE = 7_500;

/** Whole-naira order subtotal that unlocks free delivery. */
export const FREE_SHIPPING_THRESHOLD = 500_000;

/** Maximum quantity of a single product allowed in one cart line. */
export const MAX_ITEM_QUANTITY = 10;

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  card: "Card payment (demo)",
  "pay-on-delivery": "Pay on delivery",
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  paid: "Paid",
  pending: "Payment pending",
};

export const orderStatusLabels: Record<OrderStatus, string> = {
  processing: "Processing",
  fulfilled: "Fulfilled",
  cancelled: "Cancelled",
};
