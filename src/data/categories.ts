import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    id: "cat-phones",
    slug: "phones-tablets",
    name: "Phones & Tablets",
    description: "Smart devices designed for connection, creativity, and everyday mobility.",
    image:
      "/images/categories/phones-tablets.jpg",
    href: "/shop/phones-tablets",
  },
  {
    id: "cat-computers",
    slug: "computers-laptops",
    name: "Computers & Laptops",
    description: "Powerful tools for work, study, and ambitious ideas.",
    image:
      "/images/categories/computers-laptops.jpg",
    href: "/shop/computers-laptops",
  },
  {
    id: "cat-audio",
    slug: "audio-accessories",
    name: "Audio & Accessories",
    description: "Immersive sound and refined essentials for modern listening.",
    image:
      "/images/categories/audio-accessories.jpg",
    href: "/shop/audio-accessories",
  },
  {
    id: "cat-gaming",
    slug: "gaming",
    name: "Gaming",
    description: "High-performance gear built for play, precision, and immersion.",
    image:
      "/images/categories/gaming.jpg",
    href: "/shop/gaming",
  },
  {
    id: "cat-wearables",
    slug: "wearables",
    name: "Wearables",
    description: "Elegant technology that keeps pace with your day.",
    image:
      "/images/categories/wearables.jpg",
    href: "/shop/wearables",
  },
  {
    id: "cat-tv-home",
    slug: "tv-home-electronics",
    name: "TV & Home Electronics",
    description: "Premium entertainment and smart home experiences, beautifully delivered.",
    image:
      "/images/categories/tv-home-electronics.jpg",
    href: "/shop/tv-home-electronics",
  },
];
