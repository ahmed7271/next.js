"use client";

import { useCartStore } from "@/store/cart-store";
import { Product } from "@/types/shop";
import { useQueryClient } from "@tanstack/react-query";

export default function AddToCartButton({ product, quantity = 1 }: { product: Product; quantity?: number }) {
  const addItem = useCartStore((state) => state.addItem);
  const queryClient = useQueryClient();

  function handleAdd() {
    addItem(product, quantity);
    queryClient.invalidateQueries({ queryKey: ["cart"] });
  }

  return (
    <button onClick={handleAdd} className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700">
      Add to Cart
    </button>
  );
}
