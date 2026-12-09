export interface ProductFormValues {
  name: string;
  brand: string;
  categorySlug: string;
  description: string;
  price: string;
  originalPrice: string;
  image: string;
  stock: string;
  availability: string;
  badge: string;
  isFeatured: boolean;
  isNewArrival: boolean;
}

export const emptyProductFormValues: ProductFormValues = {
  name: "",
  brand: "",
  categorySlug: "",
  description: "",
  price: "",
  originalPrice: "",
  image: "",
  stock: "20",
  availability: "in-stock",
  badge: "",
  isFeatured: false,
  isNewArrival: false,
};

export interface ProductFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: ProductFormValues;
}

export const initialProductFormState: ProductFormState = { status: "idle" };

export interface OrderActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

export const initialOrderActionState: OrderActionState = { status: "idle" };
