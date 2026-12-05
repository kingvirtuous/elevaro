import type { CheckoutCustomer, PaymentMethod } from "@/types/commerce";

export interface CartActionState {
  status: "idle" | "success" | "error";
  message?: string;
  itemCount?: number;
}

export const initialCartActionState: CartActionState = { status: "idle" };

export interface CheckoutActionState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: Partial<CheckoutCustomer> & { paymentMethod?: PaymentMethod };
}

export const initialCheckoutState: CheckoutActionState = { status: "idle" };
