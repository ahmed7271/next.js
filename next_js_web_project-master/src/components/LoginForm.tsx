"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    if (result?.ok) {
      router.push("/profile");
      router.refresh();
      return;
    }

    setError("Invalid email or password. Try ahmed@gmail.com and 123456.");
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border bg-white p-8 shadow-sm">
      <h1 className="mb-2 text-3xl font-black">Login</h1>
      <p className="mb-6 text-sm text-slate-500">Demo account: ahmed@gmail.com / 123456</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="grid gap-2 text-sm font-bold">
          Email
          <input name="email" type="email" defaultValue="ahmed@gmail.com" className="rounded-lg border px-3 py-2" required />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Password
          <input name="password" type="password" defaultValue="123456" className="rounded-lg border px-3 py-2" required />
        </label>
        {error ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p> : null}
        <button className="w-full rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700">Login</button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        No account?{" "}
        <Link href="/register" className="font-bold text-emerald-700">
          Register
        </Link>
      </p>
    </div>
  );
}
