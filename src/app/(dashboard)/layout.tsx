import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import BlockedAccount from "@/components/auth/blocked-account";
import DashboardSidebar from "@/components/dashboard/shared/dashboardSideber";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { getSessionUser } from "@/lib/session";

async function SidebarWithUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  const sessionUser = session?.user;

  let user:
    | { name: string; email: string; role: "customer" | "vendor" | "admin" }
    | undefined = undefined;

  if (sessionUser) {
    const role =
      sessionUser.role === "admin" || sessionUser.role === "vendor"
        ? sessionUser.role
        : "customer";

    user = {
      name: sessionUser.name,
      email: sessionUser.email,
      role,
    };
  }

  return <DashboardSidebar user={user} />;
}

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

  return (
    <SidebarProvider>
      <Suspense fallback={<DashboardSidebar />}>
        <SidebarWithUser />
      </Suspense>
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
