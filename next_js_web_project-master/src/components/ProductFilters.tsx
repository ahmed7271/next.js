"use client";

import { categories } from "@/data/products";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="mb-6 grid gap-4 rounded-2xl border bg-white p-4 md:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">
        Category
        <select
          defaultValue={searchParams.get("category") ?? "All"}
          onChange={(event) => updateParam("category", event.target.value)}
          className="rounded-lg border px-3 py-2"
        >
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold">
        Sort
        <select
          defaultValue={searchParams.get("sort") ?? ""}
          onChange={(event) => updateParam("sort", event.target.value)}
          className="rounded-lg border px-3 py-2"
        >
          <option value="">Default</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </label>
    </div>
  );
}
