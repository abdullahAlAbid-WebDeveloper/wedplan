import { apiRequest } from "@/lib/api";

// Admin dashboard numbers.
export async function getAdminStats() {
  return apiRequest("/admin/stats");
}

// Vendor dashboard numbers.
export async function getVendorStats() {
  return apiRequest("/vendors/stats");
}

// Customer dashboard numbers.
export async function getCustomerStats() {
  return apiRequest("/customers/stats");
}
