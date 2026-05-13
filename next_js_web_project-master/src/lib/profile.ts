import { demoUser } from "@/data/users";
import { AppUser } from "@/types/shop";

let userProfile: AppUser = demoUser;

export function readProfile() {
  return userProfile;
}

export function updateProfile(data: Pick<AppUser, "name" | "phone" | "address">) {
  userProfile = { ...userProfile, ...data };
  return userProfile;
}
