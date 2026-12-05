import { z } from "zod";
import { MAX_ITEM_QUANTITY } from "./constants";

export const addToCartSchema = z.object({
  productId: z.string().trim().min(1, "A product is required."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Quantity must be at least 1.")
    .max(MAX_ITEM_QUANTITY, `You can add up to ${MAX_ITEM_QUANTITY} of this item.`)
    .default(1),
});

export const cartQuantitySchema = z.object({
  itemId: z.string().trim().min(1, "A cart item is required."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Quantity must be at least 1.")
    .max(MAX_ITEM_QUANTITY, `You can add up to ${MAX_ITEM_QUANTITY} of this item.`),
});

const phonePattern = /^[+()0-9\s-]+$/;

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .max(254, "Email is too long.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a contact phone number.")
    .max(30, "Phone number is too long.")
    .regex(phonePattern, "Enter a valid phone number."),
  addressLine1: z
    .string()
    .trim()
    .min(5, "Please enter your street address.")
    .max(120, "Address is too long."),
  addressLine2: z.string().trim().max(120, "Address is too long.").default(""),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City is too long."),
  state: z
    .string()
    .trim()
    .min(2, "Please enter your state.")
    .max(80, "State is too long."),
  postalCode: z.string().trim().max(12, "Postal code is too long.").default(""),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(56, "Country is too long.")
    .default("Nigeria"),
  paymentMethod: z.enum(["card", "pay-on-delivery"], {
    message: "Choose a payment method.",
  }),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
