import { AppUser } from "@/types/shop";

export const demoUser: AppUser = {
  id: "user-1",
  name: "Demo Student",
  email: "ahmed@gmail.com",
  phone: "01000000000",
  address: "Cairo, Egypt",
  orders: [
    { id: "ORD-1001", date: "2026-01-15", total: 127, status: "Delivered" },
    { id: "ORD-1002", date: "2026-02-03", total: 48, status: "Processing" },
  ],
};
