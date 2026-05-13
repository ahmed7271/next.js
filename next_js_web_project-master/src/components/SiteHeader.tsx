"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cart-store";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Saved", href: "/saved" },
  { label: "Cart", href: "/cart" },
  { label: "Profile", href: "/profile" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-2xl font-black text-emerald-700">
          Shop
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 ${
                pathname === link.href ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {link.label}
              {link.href === "/cart" && cartCount > 0 ? ` (${cartCount})` : ""}
            </Link>
          ))}

          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-full border border-red-200 px-4 py-2 text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          ) : (
            <Link href="/login" className="rounded-full border border-emerald-200 px-4 py-2 text-emerald-700 hover:bg-emerald-50">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
