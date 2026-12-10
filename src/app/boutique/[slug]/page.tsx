import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOP_PRODUCTS } from "@/data/shop";
import { ShopProductPage } from "@/components/ShopProductPage";

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = SHOP_PRODUCTS.find((item) => item.id === slug);
  if (!product) return {};
  return {
    title: `${product.name} — La boutique Freebies`,
    description: product.description.slice(0, 140),
  };
}

export default async function BoutiqueProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = SHOP_PRODUCTS.find((item) => item.id === slug);
  if (!product) notFound();
  return <ShopProductPage product={product} />;
}