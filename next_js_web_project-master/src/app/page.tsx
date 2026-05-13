import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import { categories, getProducts } from "@/data/products";
import Link from "next/link";

export default async function HomePage() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="grid gap-8 rounded-3xl bg-emerald-700 p-8 text-white md:grid-cols-[1.3fr_0.7fr] md:p-12">
        <div className="space-y-5">
          <p className="font-semibold uppercase tracking-widest text-emerald-100">Beginner Next.js Store</p>
          <h1 className="text-4xl font-black md:text-6xl">Shop simple products with a clean cart flow.</h1>
          <p className="max-w-2xl text-lg text-emerald-50">
            This project uses server components for product loading, client components for cart actions, NextAuth for login,
            and TanStack Query for client state examples.
          </p>
          <Link href="/products" className="inline-block rounded-full bg-white px-6 py-3 font-bold text-emerald-700 hover:bg-emerald-50">
            Browse Products
          </Link>
        </div>

        <div className="rounded-3xl bg-white/15 p-6">
          <h2 className="mb-4 text-xl font-bold">Quick Add</h2>
          <div className="space-y-3">
            {featuredProducts.slice(0, 2).map((product) => (
              <div key={product.id} className="rounded-2xl bg-white p-4 text-slate-900">
                <p className="font-bold">{product.name}</p>
                <p className="mb-3 text-sm text-slate-500">${product.price}</p>
                <AddToCartButton product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="font-semibold text-emerald-700">Categories</p>
            <h2 className="text-3xl font-black">Choose what you need</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${category}`}
              className="rounded-2xl border bg-white p-5 text-center font-bold hover:border-emerald-500 hover:text-emerald-700"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="font-semibold text-emerald-700">Featured</p>
            <h2 className="text-3xl font-black">Popular products</h2>
          </div>
          <Link href="/products" className="font-bold text-emerald-700">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
