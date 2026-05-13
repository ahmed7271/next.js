import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import { getProducts } from "@/data/products";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const allProducts = await getProducts();
  const selectedCategory = params.category ?? "All";
  const filteredProducts =
    selectedCategory === "All" ? allProducts : allProducts.filter((product) => product.category === selectedCategory);

  const products = [...filteredProducts].sort((a, b) => {
    if (params.sort === "price-low") return a.price - b.price;
    if (params.sort === "price-high") return b.price - a.price;
    if (params.sort === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div>
      <div className="mb-8">
        <p className="font-semibold text-emerald-700">Products</p>
        <h1 className="text-4xl font-black">Browse our simple catalog</h1>
      </div>

      <ProductFilters />

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
