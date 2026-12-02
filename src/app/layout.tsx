import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ELEVARO | Premium Electronics & Technology Store",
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full`}>
      <body className="min-h-full bg-white text-charcoal antialiased">{children}</body>
    </html>
  );
}
