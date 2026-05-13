"use client";

import { useCartStore } from "@/store/cart-store";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export default function CartView() {
  const items = useCartStore((state) => state.items);
  const shipping = useCartStore((state) => state.shipping);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const setShipping = useCartStore((state) => state.setShipping);

  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart", items],
    queryFn: async () => items,
    initialData: items,
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shipping === "express" ? 15 : 5;
  const total = subtotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center">
        <h1 className="text-3xl font-black">Your cart is empty</h1>
        <Link href="/products" className="mt-5 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <h1 className="text-4xl font-black">Shopping Cart</h1>
        {cartItems.map((item) => (
          <div key={item.id} className="grid gap-4 rounded-2xl border bg-white p-4 md:grid-cols-[120px_1fr_auto]">
            <Image src={item.image} alt={item.name} width={160} height={120} className="h-28 w-full rounded-xl object-cover" />
            <div>
              <h2 className="font-black">{item.name}</h2>
              <p className="text-sm text-slate-500">${item.price} each</p>
              <button onClick={() => removeItem(item.id)} className="mt-3 text-sm font-bold text-red-600">
                Remove
              </button>
            </div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
              className="h-10 w-24 rounded-lg border px-3"
            />
          </div>
        ))}
      </section>

      <aside className="h-fit rounded-3xl border bg-white p-6">
        <h2 className="mb-5 text-2xl font-black">Order Summary</h2>
        <label className="mb-4 grid gap-2 text-sm font-bold">
          Shipping
          <select value={shipping} onChange={(event) => setShipping(event.target.value as "standard" | "express")} className="rounded-lg border px-3 py-2">
            <option value="standard">Standard - $5</option>
            <option value="express">Express - $15</option>
          </select>
        </label>
        <div className="space-y-2 border-t pt-4">
          <p className="flex justify-between">
            <span>Subtotal</span>
            <b>${subtotal}</b>
          </p>
          <p className="flex justify-between">
            <span>Shipping</span>
            <b>${shippingCost}</b>
          </p>
          <p className="flex justify-between text-xl font-black">
            <span>Total</span>
            <span>${total}</span>
          </p>
        </div>
        <Link href="/checkout" className="mt-6 block rounded-lg bg-emerald-600 px-4 py-3 text-center font-bold text-white">
          Go to Checkout
        </Link>
      </aside>
    </div>
  );
}
