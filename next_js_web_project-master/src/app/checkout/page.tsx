import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border bg-white p-8">
      <p className="font-bold text-emerald-700">Checkout</p>
      <h1 className="mb-4 text-4xl font-black">Place your order</h1>
      <p className="mb-6 text-slate-600">
        This page is protected by middleware. In a real app, payment and address confirmation would be handled here.
      </p>
      <div className="rounded-2xl bg-emerald-50 p-5">
        <h2 className="font-black">Demo checkout steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-700">
          <li>Review cart items</li>
          <li>Choose shipping option</li>
          <li>Confirm user information</li>
          <li>Submit the order</li>
        </ol>
      </div>
      <Link href="/products" className="mt-6 inline-block rounded-lg bg-emerald-600 px-5 py-3 font-bold text-white">
        Continue Shopping
      </Link>
    </div>
  );
}
