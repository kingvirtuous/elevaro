import { z } from "zod";

export const productAvailabilityValues = ["in-stock", "limited", "pre-order"] as const;
export const productBadgeValues = ["New", "Featured", "Limited"] as const;

export const adminProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter a product name.")
    .max(120, "Product name is too long."),
  brand: z.string().trim().min(1, "Enter a brand.").max(80, "Brand is too long."),
  categorySlug: z.string().trim().min(1, "Choose a category."),
  description: z
    .string()
    .trim()
    .min(10, "Add a short description of at least 10 characters.")
    .max(2000, "Description is too long."),
  price: z.coerce
    .number()
    .int("Price must be a whole naira amount.")
    .min(1, "Enter a price greater than zero.")
    .max(1_000_000_000, "Price is too large."),
  originalPrice: z.coerce
    .number()
    .int("Original price must be a whole naira amount.")
    .min(0, "Original price cannot be negative.")
    .max(1_000_000_000, "Original price is too large.")
    .nullable(),
  image: z
    .string()
    .trim()
    .min(1, "Add an image path or URL.")
    .max(500, "Image value is too long.")
    .refine(
      (value) => value.startsWith("/") || /^https:\/\//i.test(value),
      {
        message:
          "Use a local path (for example /images/products/item.jpg) or an https:// image URL.",
      },
    ),
  stock: z.coerce
    .number()
    .int("Stock must be a whole number.")
    .min(0, "Stock cannot be negative.")
    .max(1_000_000, "Stock is too large."),
  availability: z.enum(productAvailabilityValues),
  badge: z.enum(productBadgeValues).nullable(),
  isFeatured: z.boolean(),
  isNewArrival: z.boolean(),
});

export type AdminProductValues = z.infer<typeof adminProductSchema>;
