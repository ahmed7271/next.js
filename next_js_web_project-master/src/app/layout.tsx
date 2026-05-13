import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import AppProviders from "@/providers/AppProviders";

export const metadata: Metadata = {
  title: "Shop",
  description: "A beginner friendly Next.js e-commerce project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <AppProviders>
          <SiteHeader />
          <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">{children}</main>
        </AppProviders>
      </body>
    </html>
  );
}
