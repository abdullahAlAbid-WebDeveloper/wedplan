// The dashboard page that belongs to each role.
export function getDashboardPath(role?: string) {
  if (role === "admin") {
    return "/dashboard/admin";
  }

  if (role === "vendor") {
    return "/dashboard/vendor";
  }

  return "/dashboard/customer";
}
