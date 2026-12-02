import {
  BadgeCheck,
  CreditCard,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { FooterLinkGroup, NavItem, ServiceHighlight, TrustItem } from "@/types/site";

export const announcementMessage = "Discover exceptional technology. Experience ELEVARO.";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/#categories" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "About", href: "/#about" },
];

export const trustItems: TrustItem[] = [
  {
    title: "Quality-focused selection",
    description: "Carefully chosen technology for everyday performance.",
    icon: BadgeCheck,
  },
  {
    title: "Secure shopping experience",
    description: "A storefront designed with customer confidence in mind.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable customer support",
    description: "Helpful guidance before and after you explore products.",
    icon: Headphones,
  },
  {
    title: "Convenient delivery",
    description: "Clear delivery information for a smooth shopping journey.",
    icon: Truck,
  },
];

export const serviceHighlights: ServiceHighlight[] = [
  {
    title: "Thoughtfully selected products",
    description:
      "We focus on devices that balance design, performance, and everyday usefulness.",
    icon: BadgeCheck,
  },
  {
    title: "Secure payment experience",
    description:
      "Future checkout flows are being designed around trusted, secure payment practices.",
    icon: CreditCard,
  },
  {
    title: "Clear delivery information",
    description:
      "Transparent delivery expectations help you shop with confidence.",
    icon: Truck,
  },
  {
    title: "Customer support",
    description:
      "A responsive support experience is central to the ELEVARO brand promise.",
    icon: Headphones,
  },
];

export const footerGroups: FooterLinkGroup[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Phones & Tablets", href: "/shop/phones-tablets" },
      { label: "Computers & Laptops", href: "/shop/computers-laptops" },
      { label: "Audio & Accessories", href: "/shop/audio-accessories" },
      { label: "Gaming", href: "/shop/gaming" },
      { label: "Wearables", href: "/shop/wearables" },
      { label: "TV & Home Electronics", href: "/shop/tv-home-electronics" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#newsletter" },
      { label: "Careers (Coming Soon)", href: "/#footer" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "FAQs", href: "/#services" },
      { label: "Shipping Information", href: "/#services" },
      { label: "Returns & Refunds", href: "/#services" },
      { label: "Warranty Information", href: "/#services" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/#footer" },
      { label: "Terms & Conditions", href: "/#footer" },
    ],
  },
];

export const socialLinks: NavItem[] = [
  { label: "Instagram", href: "https://instagram.com/elevaro" },
  { label: "Facebook", href: "https://facebook.com/elevaro" },
  { label: "TikTok", href: "https://tiktok.com/@elevaro" },
];
