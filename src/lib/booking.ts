import { apiRequest } from "@/lib/api";
import { TBooking } from "@/types";

// Load the logged in customer's bookings from the server.
export async function getMyBookings() {
  const result = await apiRequest("/bookings/mine");

  if (result.ok && Array.isArray(result.data)) {
    return result.data as TBooking[];
  }

  return [];
}

// Send a booking request. The server reads the customer from the JWT.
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
