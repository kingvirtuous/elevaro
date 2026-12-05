import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StorefrontProvider } from "@/components/providers/StorefrontProvider";
import { products } from "@/data/products";
import { getSessionUser } from "@/lib/auth/session";
import { getCartItemCount } from "@/lib/commerce/cart";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ELEVARO | Premium Electronics & Technology Store",
    template: "%s | ELEVARO",
  },
  description:
    "Discover smartphones, laptops, gaming devices, audio equipment and more at ELEVARO. Explore a premium electronics shopping experience.",
  metadataBase: new URL("https://elevaro.example"),
  openGraph: {
    title: "ELEVARO | Premium Electronics & Technology Store",
    description:
      "Discover smartphones, laptops, gaming devices, audio equipment and more at ELEVARO. Explore a premium electronics shopping experience.",
    type: "website",
    siteName: "ELEVARO",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELEVARO | Premium Electronics & Technology Store",
    description:
      "Discover smartphones, laptops, gaming devices, audio equipment and more at ELEVARO. Explore a premium electronics shopping experience.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getSessionUser();
  const cartCount = await getCartItemCount();

  return (
    <html lang="en" className={`${manrope.variable} h-full`}>
      <body className="min-h-full bg-white text-charcoal antialiased">
        <StorefrontProvider products={products}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <AnnouncementBar />
          <Header user={user} cartCount={cartCount} />
          <main id="main-content">{children}</main>
          <Footer />
        </StorefrontProvider>
      </body>
    </html>
  );
}
