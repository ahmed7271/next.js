"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinkItem({
  name,
  href,
}: {
  name: string;
  href: string;
}) {
  const pathname = usePathname();

  const isActive = pathname === href;
  return (
    <li
      className={
        isActive
          ? "text-blue-500 text-2xl font-bold"
          : "text-gray-500 text-2xl font-bold"
      }
    >
      <Link href={href}>{name}</Link>
    </li>
  );
}
