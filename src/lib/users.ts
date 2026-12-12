import { apiRequest } from "@/lib/api";

// Admin: every registered user.
export async function getAllUsers() {
  return apiRequest("/customers");
}

// Logged in user's own profile.
export async function getMyProfile() {
  return apiRequest("/users/me");
}

// Logged in user saves their own profile.
export async function updateMyProfile(body: Record<string, string>) {
  return apiRequest("/users/me", {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}
