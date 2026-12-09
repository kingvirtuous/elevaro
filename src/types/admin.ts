import type { UserRole } from "./auth";
import type {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
} from "./commerce";
import type { Product } from "./product";

export interface AdminStats {
  revenue: number;
  orderCount: number;
  processingOrders: number;
  customerCount: number;
  productCount: number;
  lowStockCount: number;
}

export interface AdminOrderListItem {
  id: string;
  orderNumber: string;
  total: number;
  itemCount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  email: string;
  fullName: string;
  createdAt: Date;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  emailVerifiedAt: Date | null;
  createdAt: Date;
  orderCount: number;
  totalSpent: number;
}

export interface AdminProduct extends Product {
  stock: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageCount: number;
  perPage: number;
}

export interface AdminProductInput {
  name: string;
  brand: string;
  categorySlug: string;
  categoryLabel: string;
  description: string;
  price: number;
  originalPrice: number | null;
  images: string[];
  stock: number;
  availability: Product["availability"];
  badge: Product["badge"] | null;
  isFeatured: boolean;
  isNewArrival: boolean;
}
