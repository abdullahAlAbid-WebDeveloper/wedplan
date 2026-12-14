import { redirect } from "next/navigation";

import BlockedAccount from "@/components/auth/blocked-account";
import DashboardSidebar from "@/components/dashboard/shared/dashboardSideber";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { getSessionUser } from "@/lib/session";

const DashBoardLayout = async ({ children }: { children: React.ReactNode }) => {
  // Nobody can open a dashboard page without signing in.
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  // Blocked users see a message instead of the dashboard.
  if (user.isBlocked) {
    return <BlockedAccount />;
  }

  // The sidebar needs one of these three exact roles.
  const role =
    user.role === "admin" || user.role === "vendor" ? user.role : "customer";

  return (
    <SidebarProvider>
      <DashboardSidebar
        user={{ name: user.name, email: user.email, role }}
      />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <span className="font-medium">Dashboard</span>
        </header>
        <main className="flex-1 p-4">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashBoardLayout;
