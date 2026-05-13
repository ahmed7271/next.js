"use server";

import { products } from "@/data/products";

const wishlistProductIds = new Set<string>();

export async function toggleWishlist(productId: string) {
  if (wishlistProductIds.has(productId)) {
    wishlistProductIds.delete(productId);
    return { wished: false };
  }

  wishlistProductIds.add(productId);
  return { wished: true };
}

export async function getSavedProducts() {
  return products.filter((product) => wishlistProductIds.has(product.id));
}
