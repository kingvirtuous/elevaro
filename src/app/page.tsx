import { products } from "@/data/products";
import { HomePageClient } from "@/components/home/HomePageClient";

export default function Home() {
  return <HomePageClient products={products} />;
}
