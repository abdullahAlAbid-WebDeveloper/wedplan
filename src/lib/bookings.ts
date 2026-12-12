import { apiRequest } from "@/lib/api";
import { TBooking } from "@/types";

// Customer: send a booking request.
export async function createBooking(payload: {
  serviceId: string;
  eventDate: string;
  eventLocation: string;
  message: string;
}) {
  return apiRequest("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// Customer: the logged in customer's own bookings.
export async function getMyBookings(): Promise<TBooking[]> {
  const result = await apiRequest("/bookings/mine");

  if (result.ok && Array.isArray(result.data)) {
    return result.data as TBooking[];
  }

  return [];
}

// Customer: cancel one of their own pending bookings.
export async function cancelBooking(id: string) {
  return apiRequest(`/bookings/${id}/cancel`, {
    method: "PATCH",
  });
}

// Vendor: booking requests sent to this vendor.
export async function getVendorBookings() {
  return apiRequest("/bookings/vendor");
}

// Admin: every booking on the site.
export async function getAllBookings() {
  return apiRequest("/bookings");
}

// Vendor: accept or reject a pending request.
export async function updateBookingStatus(id: string, status: string) {
  return apiRequest(`/bookings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

// The booking a customer filled in but could not send because of the free limit.
export type TPendingBooking = {
  serviceId: string;
  eventDate: string;
  eventLocation: string;
  message: string;
};

const PENDING_BOOKING_KEY = "wedplan_pending_booking";

// Save the booking in the browser before sending the customer to payment.
export function savePendingBooking(booking: TPendingBooking) {
  localStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify(booking));
}

// Read the saved booking after payment.
export function getPendingBooking(): TPendingBooking | null {
  const saved = localStorage.getItem(PENDING_BOOKING_KEY);

  if (!saved) {
    return null;
  }

  try {
    return JSON.parse(saved) as TPendingBooking;
  } catch {
    return null;
  }
}

// Remove the saved booking once it has been handled.
export function clearPendingBooking() {
  localStorage.removeItem(PENDING_BOOKING_KEY);
}
