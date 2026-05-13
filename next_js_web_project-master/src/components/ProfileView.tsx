"use client";

import { AppUser } from "@/types/shop";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent } from "react";

async function fetchProfile() {
  const response = await fetch("/api/profile");
  return response.json() as Promise<AppUser>;
}

async function saveProfile(data: Pick<AppUser, "name" | "phone" | "address">) {
  const response = await fetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json() as Promise<AppUser>;
}

export default function ProfileView() {
  const queryClient = useQueryClient();
  const { data: profile, isLoading } = useQuery({ queryKey: ["profile"], queryFn: fetchProfile });
  const mutation = useMutation({
    mutationFn: saveProfile,
    onSuccess: (data) => queryClient.setQueryData(["profile"], data),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      name: String(formData.get("name")),
      phone: String(formData.get("phone")),
      address: String(formData.get("address")),
    });
  }

  if (isLoading || !profile) {
    return <p className="text-center text-lg font-bold">Loading profile...</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
      <section className="rounded-3xl border bg-white p-6">
        <h1 className="mb-6 text-3xl font-black">My Profile</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="grid gap-2 text-sm font-bold">
            Name
            <input name="name" defaultValue={profile.name} className="rounded-lg border px-3 py-2" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Email
            <input defaultValue={profile.email} className="rounded-lg border bg-slate-100 px-3 py-2" disabled />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Phone
            <input name="phone" defaultValue={profile.phone} className="rounded-lg border px-3 py-2" />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Address
            <textarea name="address" defaultValue={profile.address} className="rounded-lg border px-3 py-2" />
          </label>
          <button className="rounded-lg bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700">
            {mutation.isPending ? "Saving..." : "Save Profile"}
          </button>
          {mutation.isSuccess ? <p className="text-sm font-bold text-emerald-700">Profile updated.</p> : null}
        </form>
      </section>

      <section className="rounded-3xl border bg-white p-6">
        <h2 className="mb-6 text-2xl font-black">Order History</h2>
        <div className="space-y-4">
          {profile.orders.map((order) => (
            <div key={order.id} className="rounded-2xl border p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black">{order.id}</h3>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">{order.status}</span>
              </div>
              <p className="text-sm text-slate-500">{order.date}</p>
              <p className="mt-2 font-bold">${order.total}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
