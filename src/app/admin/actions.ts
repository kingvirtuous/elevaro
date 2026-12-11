"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { collectFieldErrors } from "@/lib/auth/action-state";
import { requireAdminAction } from "@/lib/auth/admin";
import { isAdminEmail, isProtectedAdminEmail } from "@/lib/auth/admin-access";
import type { ProductFormState, OrderActionState } from "@/lib/admin/action-state";
import { adminProductSchema } from "@/lib/admin/validation";
import {
  countAdminUsersByRole,
  createAdminProduct,
  getAdminUserRole,
  listAdminCategories,
  updateAdminProduct,
  updateUserRole,
} from "@/lib/db/admin";
import {
  updateOrderPaymentStatusForAdmin,
  updateOrderStatusForAdmin,
} from "@/lib/commerce/orders";
import type { AdminProductInput } from "@/types/admin";
import type { OrderStatus, PaymentStatus } from "@/types/commerce";
import type { UserRole } from "@/types/auth";

function readValue(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function isOrderStatus(value: string): value is OrderStatus {
  return value === "processing" || value === "fulfilled" || value === "cancelled";
}

function isPaymentStatus(value: string): value is PaymentStatus {
  return value === "paid" || value === "pending";
}

function isUserRole(value: string): value is UserRole {
  return value === "customer" || value === "admin";
}

export async function saveProductAction(
  _previousState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdminAction();

  const id = readValue(formData, "id");
  const values = {
    name: readValue(formData, "name"),
    brand: readValue(formData, "brand"),
    categorySlug: readValue(formData, "categorySlug"),
    description: readValue(formData, "description"),
    price: readValue(formData, "price"),
    originalPrice: readValue(formData, "originalPrice"),
    image: readValue(formData, "image"),
    stock: readValue(formData, "stock"),
    availability: readValue(formData, "availability") || "in-stock",
    badge: readValue(formData, "badge"),
    isFeatured: formData.get("isFeatured") === "on",
    isNewArrival: formData.get("isNewArrival") === "on",
  };

  const parsed = adminProductSchema.safeParse({
    ...values,
    originalPrice: values.originalPrice.trim() === "" ? null : values.originalPrice,
    badge: values.badge === "" ? null : values.badge,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: collectFieldErrors(parsed.error.issues),
      values,
    };
  }

  const categories = await listAdminCategories();
  const category = categories.find((item) => item.slug === parsed.data.categorySlug);

  if (!category) {
    return {
      status: "error",
      message: "Choose a valid category.",
      fieldErrors: { categorySlug: ["Choose a valid category."] },
      values,
    };
  }

  const input: AdminProductInput = {
    name: parsed.data.name,
    brand: parsed.data.brand,
    categorySlug: category.slug,
    categoryLabel: category.name,
    description: parsed.data.description,
    price: parsed.data.price,
    originalPrice: parsed.data.originalPrice,
    images: [parsed.data.image],
    stock: parsed.data.stock,
    availability: parsed.data.availability,
    badge: parsed.data.badge,
    isFeatured: parsed.data.isFeatured,
    isNewArrival: parsed.data.isNewArrival,
  };

  try {
    if (id) {
      await updateAdminProduct(id, input);
    } else {
      await createAdminProduct(input);
    }
  } catch (error) {
    console.error("saveProductAction failed", error);

    return {
      status: "error",
      message: "We could not save this product. Please try again.",
      values,
    };
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath(`/products/${id}`);
  redirect("/admin/products?saved=1");
}

export async function updateOrderStatusAction(
  _previousState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  await requireAdminAction();

  const orderNumber = readValue(formData, "orderNumber");
  const status = readValue(formData, "status");

  if (!orderNumber || !isOrderStatus(status)) {
    return { status: "error", message: "Choose a valid order status." };
  }

  const result = await updateOrderStatusForAdmin(orderNumber, status);

  if (!result.ok) {
    return { status: "error", message: result.message ?? "Could not update this order." };
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderNumber}`);
  revalidatePath("/account/orders");

  return { status: "success", message: "Order status updated." };
}

export async function updateOrderPaymentStatusAction(
  _previousState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  await requireAdminAction();

  const orderNumber = readValue(formData, "orderNumber");
  const paymentStatus = readValue(formData, "paymentStatus");

  if (!orderNumber || !isPaymentStatus(paymentStatus)) {
    return { status: "error", message: "Choose a valid payment status." };
  }

  const updated = await updateOrderPaymentStatusForAdmin(orderNumber, paymentStatus);

  if (!updated) {
    return { status: "error", message: "Order not found." };
  }

  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderNumber}`);
  revalidatePath("/account/orders");

  return { status: "success", message: "Payment status updated." };
}

export async function updateCustomerRoleAction(
  _previousState: OrderActionState,
  formData: FormData,
): Promise<OrderActionState> {
  const admin = await requireAdminAction();

  const userId = readValue(formData, "userId");
  const role = readValue(formData, "role");

  if (!userId || !isUserRole(role)) {
    return { status: "error", message: "Choose a valid account role." };
  }

  if (userId === admin.id && role !== "admin") {
    return { status: "error", message: "You cannot remove your own admin access." };
  }

  const target = await getAdminUserRole(userId);

  if (!target) {
    return { status: "error", message: "Customer not found." };
  }

  if (isProtectedAdminEmail(target.email)) {
    return {
      status: "error",
      message: "The owner account is protected and cannot be demoted.",
    };
  }

  if (role === "customer" && isAdminEmail(target.email)) {
    return {
      status: "error",
      message:
        "This account is managed by the ADMIN_EMAILS allowlist and stays an administrator.",
    };
  }

  if (role === "customer" && target.role === "admin") {
    const adminCount = await countAdminUsersByRole("admin");

    if (adminCount <= 1) {
      return {
        status: "error",
        message: "At least one administrator is required.",
      };
    }
  }

  const updated = await updateUserRole(userId, role);

  if (!updated) {
    return { status: "error", message: "Customer not found." };
  }

  revalidatePath("/admin/customers");

  return { status: "success", message: "Account role updated." };
}
