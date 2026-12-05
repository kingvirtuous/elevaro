import { cookies } from "next/headers";

const CART_COOKIE = "elevaro_cart";
const CART_DURATION_MS = 1000 * 60 * 60 * 24 * 30;

function shouldUseSecureCookie(): boolean {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return siteUrl ? siteUrl.startsWith("https://") : false;
}

export async function readCartCookie(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value;
}

export async function writeCartCookie(cartId: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE, cartId, {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(),
    path: "/",
    expires: new Date(Date.now() + CART_DURATION_MS),
  });
}

export async function clearCartCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(CART_COOKIE);
}

export { CART_COOKIE };
