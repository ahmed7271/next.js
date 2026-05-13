"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Filter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  function handleFilter(filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("search", filter);
    router.replace(`${pathName}?${params.toString()}`);
  }

  return (
    <div className="flex gap-4 my-4 border border-gray-300 p-2 w-fit mx-auto">
      <button
        onClick={() => handleFilter("all")}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        All
      </button>
      <button
        onClick={() => handleFilter("vegetarian")}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Vegetarian
      </button>
      <button
        onClick={() => handleFilter("non-vegetarian")}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Non-Vegetarian
      </button>
    </div>
  );
}
