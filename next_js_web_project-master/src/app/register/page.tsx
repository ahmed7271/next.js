import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md rounded-3xl border bg-white p-8 shadow-sm">
      <h1 className="mb-2 text-3xl font-black">Register</h1>
      <p className="mb-6 text-sm text-slate-500">This mock form explains the flow without saving to a database.</p>

      <form className="space-y-4">
        <label className="grid gap-2 text-sm font-bold">
          Full Name
          <input className="rounded-lg border px-3 py-2" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Email
          <input type="email" className="rounded-lg border px-3 py-2" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Password
          <input type="password" className="rounded-lg border px-3 py-2" placeholder="Create a password" />
        </label>
        <Link href="/login" className="block rounded-lg bg-emerald-600 px-4 py-3 text-center font-bold text-white hover:bg-emerald-700">
          Create Account
        </Link>
      </form>
    </div>
  );
}
