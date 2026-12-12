import { redirect } from "next/navigation";

import { getDashboardPath } from "@/lib/roles";
import { getSessionUser } from "@/lib/session";

// Only customers can open the customer dashboard.
const CustomerLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role !== "customer") {
    redirect(getDashboardPath(user.role));
  }

  return <>{children}</>;
};

export default CustomerLayout;
