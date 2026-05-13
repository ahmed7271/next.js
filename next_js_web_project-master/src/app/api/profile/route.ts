import { readProfile, updateProfile } from "@/lib/profile";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(readProfile());
}

export async function PUT(request: Request) {
  const body = await request.json();
  return NextResponse.json(
    updateProfile({
      name: body.name,
      phone: body.phone,
      address: body.address,
    }),
  );
}
