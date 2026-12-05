import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT_RATE } from "./constants";
import type { CartTotals } from "@/types/commerce";

export interface TotalsLine {
  quantity: number;
  unitPrice: number;
}

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;

  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_RATE;
}

export function calculateCartTotals(lines: TotalsLine[]): CartTotals {
  const itemCount = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = lines.reduce(
    (total, line) => total + line.quantity * line.unitPrice,
    0,
  );
  const shipping = calculateShipping(subtotal);

  return {
    itemCount,
    subtotal,
    shipping,
    total: subtotal + shipping,
    freeShippingRemaining: Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0),
  };
}

export function calculateLineTotal(unitPrice: number, quantity: number): number {
  return unitPrice * quantity;
}
