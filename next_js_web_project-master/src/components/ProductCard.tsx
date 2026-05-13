"use client";

import { toggleWishlist } from "@/actions/wishlist";
import { Product } from "@/types/shop";
import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const [isWished, setIsWished] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleWishlist() {
    startTransition(async () => {
      const result = await toggleWishlist(product.id);
      setIsWished(result.wished);
    });
  }

  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <Link href={`/products/${product.id}`}>
        <Image src={product.image} alt={product.name} width={500} height={350} className="h-52 w-full object-cover" />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-emerald-600">{product.category}</p>
            <Link href={`/products/${product.id}`} className="text-lg font-bold hover:text-emerald-700">
              {product.name}
            </Link>
          </div>
          <p className="font-black">${product.price}</p>
        </div>

        <p className="text-sm text-slate-600">{expanded ? product.description : product.shortDescription}</p>
        <button onClick={() => setExpanded((value) => !value)} className="text-sm font-semibold text-emerald-700">
          {expanded ? "See Less" : "See More"}
        </button>

        <div className="flex items-center justify-between gap-2">
          <AddToCartButton product={product} />
          <button
            onClick={handleWishlist}
            disabled={isPending}
            className="rounded-lg border px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100"
          >
            {isWished ? "Saved" : "Wishlist"}
          </button>
        </div>
      </div>
    </article>
  );
}
