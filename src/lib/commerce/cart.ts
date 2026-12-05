import { randomUUID } from "node:crypto";
import { and, asc, eq, sql, sum } from "drizzle-orm";
import { getDb } from "@/db";
import { cartItems, carts, products } from "@/db/schema";
import { toProduct } from "@/lib/db/catalog";
import type { CartLine, CartSummary } from "@/types/commerce";
import { MAX_ITEM_QUANTITY } from "./constants";
import { clearCartCookie, readCartCookie, writeCartCookie } from "./cookies";
import { calculateCartTotals, calculateLineTotal } from "./totals";

function emptyCart(): CartSummary {
  return {
    id: null,
    items: [],
    itemCount: 0,
    subtotal: 0,
    shipping: 0,
    total: 0,
    freeShippingRemaining: 0,
  };
}

async function getCartItemCountForCart(cartId: string): Promise<number> {
  const db = await getDb();
  const [result] = await db
    .select({ value: sum(cartItems.quantity) })
    .from(cartItems)
    .where(eq(cartItems.cartId, cartId));

  return Number(result?.value ?? 0);
}

async function touchCart(cartId: string): Promise<void> {
  const db = await getDb();
  await db.update(carts).set({ updatedAt: new Date() }).where(eq(carts.id, cartId));
}

/**
 * Returns the active cart for the browser, creating one when needed.
 * Signed-in carts are reused across devices and merged on login.
 */
export async function getOrCreateCart(
  userId?: string | null,
): Promise<{ id: string }> {
  const db = await getDb();
  const cookieId = await readCartCookie();

  if (cookieId) {
    const [cookieCart] = await db
      .select()
      .from(carts)
      .where(eq(carts.id, cookieId))
      .limit(1);

    if (cookieCart && (!cookieCart.userId || cookieCart.userId === userId)) {
      return cookieCart;
    }
  }

  if (userId) {
    const [userCart] = await db
      .select()
      .from(carts)
      .where(eq(carts.userId, userId))
      .limit(1);

    if (userCart) {
      await writeCartCookie(userCart.id);
      return userCart;
    }
  }

  const [cart] = await db
    .insert(carts)
    .values({ id: randomUUID(), userId: userId ?? null })
    .returning();

  await writeCartCookie(cart.id);
  return cart;
}

export async function getCartSummaryById(cartId: string): Promise<CartSummary> {
  const db = await getDb();
  const [cart] = await db.select().from(carts).where(eq(carts.id, cartId)).limit(1);

  if (!cart) return emptyCart();

  const rows = await db
    .select({ item: cartItems, product: products })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.cartId, cartId))
    .orderBy(asc(cartItems.createdAt));

  const items: CartLine[] = rows.map(({ item, product }) => {
    const mapped = toProduct(product);

    return {
      itemId: item.id,
      productId: item.productId,
      quantity: item.quantity,
      product: mapped,
      lineTotal: calculateLineTotal(mapped.price, item.quantity),
    };
  });

  const totals = calculateCartTotals(
    items.map((item) => ({ quantity: item.quantity, unitPrice: item.product.price })),
  );

  return { id: cartId, items, ...totals };
}

export async function getCartSummary(): Promise<CartSummary> {
  const cartId = await readCartCookie();

  if (!cartId) return emptyCart();

  return getCartSummaryById(cartId);
}

export async function getCartItemCount(): Promise<number> {
  const cartId = await readCartCookie();

  if (!cartId) return 0;

  return getCartItemCountForCart(cartId);
}

export async function addToCart(
  productId: string,
  quantity: number,
  userId?: string | null,
): Promise<{ itemCount: number }> {
  const db = await getDb();
  const product = await db
    .select({ id: products.id })
    .from(products)
    .where(eq(products.id, productId))
    .limit(1);

  if (!product[0]) {
    throw new Error("Product not found");
  }

  const safeQuantity = Math.max(1, Math.min(quantity, MAX_ITEM_QUANTITY));
  const cart = await getOrCreateCart(userId);

  const [existing] = await db
    .select()
    .from(cartItems)
    .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.productId, productId)))
    .limit(1);

  if (existing) {
    await db
      .update(cartItems)
      .set({
        quantity: Math.min(existing.quantity + safeQuantity, MAX_ITEM_QUANTITY),
        updatedAt: new Date(),
      })
      .where(eq(cartItems.id, existing.id));
  } else {
    await db.insert(cartItems).values({
      id: randomUUID(),
      cartId: cart.id,
      productId,
      quantity: safeQuantity,
    });
  }

  await touchCart(cart.id);

  return { itemCount: await getCartItemCountForCart(cart.id) };
}

export async function updateCartItemQuantity(
  itemId: string,
  quantity: number,
): Promise<void> {
  const cartId = await readCartCookie();

  if (!cartId) return;

  const db = await getDb();
  const nextQuantity = Math.max(0, Math.min(quantity, MAX_ITEM_QUANTITY));

  if (nextQuantity === 0) {
    await db
      .delete(cartItems)
      .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)));
  } else {
    await db
      .update(cartItems)
      .set({ quantity: nextQuantity, updatedAt: new Date() })
      .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)));
  }

  await touchCart(cartId);
}

export async function removeCartItem(itemId: string): Promise<void> {
  const cartId = await readCartCookie();

  if (!cartId) return;

  const db = await getDb();
  await db
    .delete(cartItems)
    .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)));
  await touchCart(cartId);
}

export async function clearCart(): Promise<void> {
  const cartId = await readCartCookie();

  if (!cartId) return;

  const db = await getDb();
  await db.delete(cartItems).where(eq(cartItems.cartId, cartId));
  await touchCart(cartId);
}

export async function clearCartSession(): Promise<void> {
  await clearCartCookie();
}

/**
 * Associates a guest cart with a newly authenticated user and merges any
 * existing account cart. Quantities are combined and capped per product.
 */
export async function mergeCartForUser(userId: string): Promise<string | null> {
  const db = await getDb();
  const cookieId = await readCartCookie();

  const [cookieCart] = cookieId
    ? await db.select().from(carts).where(eq(carts.id, cookieId)).limit(1)
    : [];

  const [userCart] = await db
    .select()
    .from(carts)
    .where(eq(carts.userId, userId))
    .limit(1);

  if (userCart) {
    const canMerge =
      cookieCart &&
      cookieCart.id !== userCart.id &&
      (!cookieCart.userId || cookieCart.userId === userId);

    if (canMerge) {
      const guestItems = await db
        .select()
        .from(cartItems)
        .where(eq(cartItems.cartId, cookieCart.id));

      if (guestItems.length > 0) {
        await db
          .insert(cartItems)
          .values(
            guestItems.map((item) => ({
              id: randomUUID(),
              cartId: userCart.id,
              productId: item.productId,
              quantity: item.quantity,
            })),
          )
          .onConflictDoUpdate({
            target: [cartItems.cartId, cartItems.productId],
            set: {
              quantity: sql`least(${cartItems.quantity} + excluded.quantity, ${MAX_ITEM_QUANTITY})`,
              updatedAt: new Date(),
            },
          });
      }

      await db.delete(carts).where(eq(carts.id, cookieCart.id));
    }

    await writeCartCookie(userCart.id);
    return userCart.id;
  }

  if (cookieCart && (!cookieCart.userId || cookieCart.userId === userId)) {
    await db
      .update(carts)
      .set({ userId, updatedAt: new Date() })
      .where(eq(carts.id, cookieCart.id));
    await writeCartCookie(cookieCart.id);
    return cookieCart.id;
  }

  return null;
}
