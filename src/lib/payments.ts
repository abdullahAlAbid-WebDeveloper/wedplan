import { apiRequest } from "@/lib/api";

// Vendor: start the Stripe Checkout for premium.
export async function createVendorCheckoutSession() {
  return apiRequest("/payments/vendor/create-checkout-session", {
    method: "POST",
  });
}

// Customer: start the Stripe Checkout for a plan.
export async function createCustomerCheckoutSession(plan: string) {
  return apiRequest("/payments/customer/create-checkout-session", {
    method: "POST",
    body: JSON.stringify({ plan }),
  });
}

// Payment page: ask the server to confirm the Stripe payment.
export async function verifyPaymentSession(sessionId: string) {
  return apiRequest(`/payments/verify-session?session_id=${sessionId}`);
}
