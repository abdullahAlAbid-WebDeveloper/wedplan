import { apiRequest } from "@/lib/api";
import { TService } from "@/types";

// Public: only approved services, used by the Browse Services page.
// It goes through the Next.js proxy, so the server URL stays private.
export async function getPublicServices(): Promise<TService[]> {
  const result = await apiRequest("/services?status=approved");

  if (!result.ok) {
    throw new Error("Could not load services.");
  }

  return result.data as TService[];
}

// Public: one service for the details page. Returns null when not found.
export async function getServiceById(id: string): Promise<TService | null> {
  const result = await apiRequest(`/services/${id}`);

  if (!result.ok) {
    return null;
  }

  return result.data as TService;
}

// Vendor: the logged in vendor's own services.
export async function getVendorServices() {
  return apiRequest("/services/mine");
}

// Vendor: submit a new service to the server.
export async function createService(service: {
  title: string;
  category: string;
  price: number;
  location: string;
  description: string;
  image: string;
  images: string[];
}) {
  return apiRequest("/services", {
    method: "POST",
    body: JSON.stringify(service),
  });
}

// Admin: every submitted service.
export async function getAdminServices() {
  return apiRequest("/services/admin/all");
}

// Vendor: update one of my own services.
export async function updateService(
  id: string,
  service: {
    title: string;
    category: string;
    price: number;
    location: string;
    description: string;
    image: string;
    images?: string[];
  },
) {
  return apiRequest(`/services/${id}`, {
    method: "PATCH",
    body: JSON.stringify(service),
  });
}

// Vendor: show or hide one of my own services.
export async function updateServiceAvailability(
  id: string,
  isAvailable: boolean,
) {
  return apiRequest(`/services/${id}/availability`, {
    method: "PATCH",
    body: JSON.stringify({ isAvailable }),
  });
}

// Vendor: delete one of my own services.
export async function deleteService(id: string) {
  return apiRequest(`/services/${id}`, {
    method: "DELETE",
  });
}

// Admin: approve or reject one service.
export async function updateServiceStatus(id: string, status: string) {
  return apiRequest(`/services/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
