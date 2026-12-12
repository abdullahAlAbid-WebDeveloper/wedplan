// Small helpers used by more than one page.

// "2026-12-01" -> "12/1/2026"
export function formatDate(value?: string) {
  if (!value) {
    return "—";
  }

  return new Date(value).toLocaleDateString();
}

// 9 + "usd" -> "$9.00"
export function formatAmount(amount: number, currency: string) {
  const symbol = currency === "usd" ? "$" : `${currency.toUpperCase()} `;

  return `${symbol}${Number(amount || 0).toFixed(2)}`;
}

// Badge color for a booking status.
export function getBookingStatusClass(status: string) {
  if (status === "accepted") {
    return "bg-green-50 text-green-700";
  }

  if (status === "rejected") {
    return "bg-red-50 text-red-700";
  }

  if (status === "cancelled") {
    return "bg-gray-100 text-gray-600";
  }

  return "bg-amber-50 text-amber-700";
}

// Badge color for a service status.
export function getServiceStatusClass(status: string) {
  if (status === "approved") {
    return "bg-green-50 text-green-700";
  }

  if (status === "rejected") {
    return "bg-red-50 text-red-700";
  }

  return "bg-[#F6EDE6] text-[#8B2E3F]";
}

// Badge color for a payment status.
export function getPaymentStatusClass(status: string) {
  if (status === "success") {
    return "bg-green-50 text-green-700";
  }

  if (status === "failed") {
    return "bg-red-50 text-red-700";
  }

  return "bg-amber-50 text-amber-700";
}

// "John Doe" -> "JD"
export function getInitials(name?: string) {
  if (!name) {
    return "U";
  }

  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
