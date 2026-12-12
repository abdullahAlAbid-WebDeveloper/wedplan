import { apiRequest } from "@/lib/api";

// Admin: every premium payment.
export async function getAllTransactions() {
  return apiRequest("/transactions");
}
