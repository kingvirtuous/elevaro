export type ProductCategorySlug =
  | "phones-tablets"
  | "computers-laptops"
  | "audio-accessories"
  | "gaming"
  | "wearables"
  | "tv-home-electronics";

export type ProductAvailability = "in-stock" | "limited" | "pre-order";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategorySlug;
  categoryLabel: string;
  description: string;
  /** Whole-naira amount for demonstration catalogue pricing. */
  price: number;
  /** Optional original whole-naira amount for demonstration comparison pricing. */
  originalPrice?: number;
  currency: "NGN";
  images: string[];
  rating: number;
  reviewCount: number;
  badge?: "New" | "Featured" | "Limited";
  specifications: ProductSpecification[];
  isFeatured: boolean;
  isNewArrival: boolean;
  availability: ProductAvailability;
  /** Units currently held in the store's inventory. */
  stock?: number;
}

export interface Category {
  id: string;
  slug: ProductCategorySlug;
  name: string;
  description: string;
  image: string;
  href: string;
}
