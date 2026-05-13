"use client";

import AddToCartButton from "@/components/AddToCartButton";
import { Product } from "@/types/shop";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

export default function ProductDetailsView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { data } = useQuery({
    queryKey: ["product", product.id],
    queryFn: async () => product,
    initialData: product,
  });

  return (
    <section className="grid gap-8 md:grid-cols-2">
      <Image src={data.image} alt={data.name} width={800} height={650} className="h-[450px] rounded-3xl object-cover" />

      <div className="space-y-5">
        <p className="font-bold text-emerald-700">{data.category}</p>
        <h1 className="text-4xl font-black">{data.name}</h1>
        <p className="text-3xl font-black">${data.price}</p>
        <p className="text-slate-600">{data.description}</p>
        <p className="font-semibold">Rating: {data.rating} / 5</p>
        <p className="font-semibold">Stock: {data.stock} items</p>

        <label className="grid max-w-40 gap-2 text-sm font-bold">
          Quantity
          <input
            type="number"
            min="1"
            max={data.stock}
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="rounded-lg border px-3 py-2"
          />
        </label>

        <AddToCartButton product={data} quantity={quantity} />
      </div>
    </section>
  );
}
