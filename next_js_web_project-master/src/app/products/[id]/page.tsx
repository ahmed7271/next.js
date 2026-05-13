import ProductDetailsView from "@/components/ProductDetailsView";
import { getProductById } from "@/data/products";
import { notFound } from "next/navigation";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  return <ProductDetailsView product={product} />;
}
