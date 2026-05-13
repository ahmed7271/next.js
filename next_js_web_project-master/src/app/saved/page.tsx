import { getSavedProducts } from "@/actions/wishlist";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function SavedProductsPage() {
  const savedProducts = await getSavedProducts();

  return (
    <div>
      <div className="mb-8">
        <p className="font-semibold text-emerald-700">Wishlist</p>
        <h1 className="text-4xl font-black">Saved Products</h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-3xl border bg-white p-10 text-center">
          <h2 className="text-2xl font-black">No saved products yet</h2>
          <p className="mt-2 text-slate-500">Open products and press Wishlist to save items here.</p>
          <Link href="/products" className="mt-5 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
