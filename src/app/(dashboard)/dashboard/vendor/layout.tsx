import { redirect } from "next/navigation";

import { getDashboardPath } from "@/lib/roles";
import { getSessionUser } from "@/lib/session";

// Only vendors can open the vendor dashboard.
const VendorLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "vendor") {
    redirect(getDashboardPath(user.role));
  }

  return <>{children}</>;
};

export default VendorLayout;
