import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import {
  getCategoryFromDb,
  getProductFromDb,
  listRelatedProductsFromDb,
} from "@/lib/db/catalog";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductFromDb(slug);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | ELEVARO`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductFromDb(slug);

  if (!product) notFound();

  const category = await getCategoryFromDb(product.category);

  if (!category) notFound();

  const relatedProducts = await listRelatedProductsFromDb(product);

  return (
    <ProductDetail product={product} category={category} relatedProducts={relatedProducts} />
  );
}
