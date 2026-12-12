import { redirect } from "next/navigation";

import { getDashboardPath } from "@/lib/roles";
import { getSessionUser } from "@/lib/session";

// Only admins can open the admin dashboard.
const AdminLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "admin") {
    redirect(getDashboardPath(user.role));
  }

  return <>{children}</>;
};

export default AdminLayout;
