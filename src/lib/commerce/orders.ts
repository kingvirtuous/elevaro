import { randomBytes, randomUUID } from "node:crypto";
import { asc, desc, eq, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import { cartItems, orderItems, orders } from "@/db/schema";
import type {
  CartSummary,
  CheckoutCustomer,
  OrderItem,
  OrderListItem,
  OrderStatus,
  OrderSummary,
  PaymentMethod,
  PaymentStatus,
} from "@/types/commerce";
import { calculateCartTotals, calculateLineTotal } from "./totals";

const orderDateFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "UTC",
});

function createOrderNumber(): string {
  const stamp = orderDateFormatter.format(new Date()).replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();

  return `ELV-${stamp}-${suffix}`;
}

function toOrderItem(row: typeof orderItems.$inferSelect): OrderItem {
  return {
    id: row.id,
    productId: row.productId,
    productSlug: row.productSlug,
    name: row.name,
    brand: row.brand,
    image: row.image,
    unitPrice: row.unitPrice,
    quantity: row.quantity,
    lineTotal: calculateLineTotal(row.unitPrice, row.quantity),
  };
}

function toOrderSummary(
  row: typeof orders.$inferSelect,
  items: Array<typeof orderItems.$inferSelect>,
): OrderSummary {
  return {
    id: row.id,
    orderNumber: row.orderNumber,
    userId: row.userId,
    email: row.email,
    fullName: row.fullName,
    phone: row.phone,
    addressLine1: row.addressLine1,
    addressLine2: row.addressLine2,
    city: row.city,
    state: row.state,
    postalCode: row.postalCode,
    country: row.country,
    subtotal: row.subtotal,
    shipping: row.shipping,
    total: row.total,
    paymentMethod: row.paymentMethod as PaymentMethod,
    paymentStatus: row.paymentStatus as PaymentStatus,
    status: row.status as OrderStatus,
    createdAt: row.createdAt,
    items: items.map(toOrderItem),
  };
}

export interface CreateOrderInput {
  cart: CartSummary;
  customer: CheckoutCustomer;
  paymentMethod: PaymentMethod;
  userId?: string | null;
}

export async function createOrderFromCart(
  input: CreateOrderInput,
): Promise<OrderSummary> {
  if (!input.cart.id || input.cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const db = await getDb();
  const totals = calculateCartTotals(
    input.cart.items.map((item) => ({
      quantity: item.quantity,
      unitPrice: item.product.price,
    })),
  );
  const orderId = randomUUID();
  const orderNumber = createOrderNumber();
  const paymentStatus: PaymentStatus =
    input.paymentMethod === "card" ? "paid" : "pending";
  const cartId = input.cart.id;

  await db.transaction(async (tx) => {
    await tx.insert(orders).values({
      id: orderId,
      orderNumber,
      userId: input.userId ?? null,
      email: input.customer.email.trim().toLowerCase(),
      fullName: input.customer.fullName.trim(),
      phone: input.customer.phone.trim(),
      addressLine1: input.customer.addressLine1.trim(),
      addressLine2: input.customer.addressLine2.trim() || null,
      city: input.customer.city.trim(),
      state: input.customer.state.trim(),
      postalCode: input.customer.postalCode.trim() || null,
      country: input.customer.country.trim() || "Nigeria",
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      paymentMethod: input.paymentMethod,
      paymentStatus,
      status: "processing",
    });

    await tx.insert(orderItems).values(
      input.cart.items.map((item) => ({
        id: randomUUID(),
        orderId,
        productId: item.productId,
        productSlug: item.product.slug,
        name: item.product.name,
        brand: item.product.brand,
        image: item.product.images[0] ?? "",
        unitPrice: item.product.price,
        quantity: item.quantity,
      })),
    );

    await tx.delete(cartItems).where(eq(cartItems.cartId, cartId));
  });

  const order = await getOrderWithItems(orderNumber);

  if (!order) {
    throw new Error("Order could not be loaded after creation");
  }

  return order;
}

export async function getOrderWithItems(
  orderNumber: string,
): Promise<OrderSummary | null> {
  const db = await getDb();
  const [row] = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);

  if (!row) return null;

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, row.id))
    .orderBy(asc(orderItems.createdAt));

  return toOrderSummary(row, items);
}

export async function listOrdersForUser(
  userId: string,
  limit?: number,
): Promise<OrderListItem[]> {
  const db = await getDb();
  const query = db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt));

  const rows = limit ? await query.limit(limit) : await query;

  if (rows.length === 0) return [];

  const itemRows = await db
    .select({ orderId: orderItems.orderId, quantity: orderItems.quantity })
    .from(orderItems)
    .where(
      inArray(
        orderItems.orderId,
        rows.map((row) => row.id),
      ),
    );

  const counts = new Map<string, number>();

  for (const item of itemRows) {
    counts.set(item.orderId, (counts.get(item.orderId) ?? 0) + item.quantity);
  }

  return rows.map((row) => ({
    id: row.id,
    orderNumber: row.orderNumber,
    total: row.total,
    itemCount: counts.get(row.id) ?? 0,
    status: row.status as OrderStatus,
    paymentStatus: row.paymentStatus as PaymentStatus,
    createdAt: row.createdAt,
  }));
}

export function canViewOrder(order: OrderSummary, userId: string | null): boolean {
  if (order.userId) return order.userId === userId;

  // Guest orders are accessible through their unguessable order number.
  return true;
}
