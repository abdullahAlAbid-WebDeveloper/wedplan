import { redirect } from "next/navigation";

import { getDashboardPath } from "@/lib/roles";
import { getSessionUser } from "@/lib/session";

// /dashboard sends each user to the dashboard of their own role.
const DashboardPage = async () => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  redirect(getDashboardPath(user.role));
};

export default DashboardPage;
