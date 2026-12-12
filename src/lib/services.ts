import { apiRequest } from "@/lib/api";
import { TService } from "@/types";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

// Public: only approved services, used by the Browse Services page.
export async function getPublicServices(): Promise<TService[]> {
  const response = await fetch(`${API_URL}/services?status=approved`);

  if (!response.ok) {
    throw new Error("Could not load services.");
  }

  const services: TService[] = await response.json();

  return services;
}

// Public: one service for the details page. Returns null when not found.
export async function getServiceById(id: string): Promise<TService | null> {
  const response = await fetch(`${API_URL}/services/${id}`);

  if (!response.ok) {
    return null;
  }

  const service: TService = await response.json();

  return service;
}

// Vendor: the logged in vendor's own services.
export async function getVendorServices(): Promise<TService[]> {
  const result = await apiRequest("/services/mine");

  if (result.ok && Array.isArray(result.data)) {
    return result.data as TService[];
  }

  return [];
}

// Vendor: submit a new service to the server.
export async function createService(service: {
  title: string;
  category: string;
  price: number;
  location: string;
  description: string;
  image: string;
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
