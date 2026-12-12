import { apiRequest } from "@/lib/api";

// Admin: every registered user (safe fields only).
export async function getAllUsers() {
  return apiRequest("/users");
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

// Admin: block or unblock a user.
export async function updateUserBlocked(id: string, isBlocked: boolean) {
  return apiRequest(`/users/${id}/block`, {
    method: "PATCH",
    body: JSON.stringify({ isBlocked }),
  });
}
