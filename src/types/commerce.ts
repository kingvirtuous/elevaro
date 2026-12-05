import type { Product } from "./product";

export type PaymentMethod = "card" | "pay-on-delivery";
export type PaymentStatus = "paid" | "pending";
export type OrderStatus = "processing" | "fulfilled" | "cancelled";

export interface CartLine {
  itemId: string;
  productId: string;
  quantity: number;
  product: Product;
  lineTotal: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  freeShippingRemaining: number;
}

export interface CartSummary extends CartTotals {
  id: string | null;
  items: CartLine[];
}

export interface OrderItem {
  id: string;
  productId: string;
  productSlug: string;
  name: string;
  brand: string;
  image: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  userId: string | null;
  email: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string | null;
  country: string;
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: Date;
  items: OrderItem[];
}

export interface OrderListItem {
  id: string;
  orderNumber: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: Date;
}

export interface CheckoutCustomer {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
