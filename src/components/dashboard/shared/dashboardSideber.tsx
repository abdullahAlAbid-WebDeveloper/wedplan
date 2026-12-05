"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  CreditCard,
  Heart,
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  TDashboardRole,
  TDashboardSidebarProps,
  TDashBoardSideberItem,
} from "@/types";

const roleLabels: Record<TDashboardRole, string> = {
  customer: "Customer",
  vendor: "Vendor",
  admin: "Admin",
};

// Menu items for each role.
const roleNavItems: Record<TDashboardRole, TDashBoardSideberItem[]> = {
  customer: [
    {
      title: "Dashboard",
      href: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      title: "Browse Services",
      href: "/dashboard/customer/services",
      icon: Store,
    },
    {
      title: "My Bookings",
      href: "/dashboard/customer/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Premium",
      href: "/dashboard/customer/premium",
      icon: Sparkles,
    },
  ],
  vendor: [
    {
      title: "Dashboard",
      href: "/dashboard/vendor",
      icon: LayoutDashboard,
    },
    {
      title: "My Services",
      href: "/dashboard/vendor/services",
      icon: Store,
    },
    {
      title: "Add Service",
      href: "/dashboard/vendor/services/new",
      icon: PlusCircle,
    },
    {
      title: "Bookings",
      href: "/dashboard/vendor/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Premium",
      href: "/dashboard/vendor/premium",
      icon: Sparkles,
    },
  ],
  admin: [
    {
      title: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      title: "Service Approvals",
      href: "/dashboard/admin/services",
      icon: ShieldCheck,
    },
    {
      title: "Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      title: "Bookings",
      href: "/dashboard/admin/bookings",
      icon: CalendarCheck,
    },
    {
      title: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
  ],
};

const DashboardSidebar = ({ user }: TDashboardSidebarProps) => {
  const pathname = usePathname();

  // If there is no logged in user, show the customer menu.
  const role: TDashboardRole = user?.role ?? "customer";

  const userName = user?.name ?? "WedPlan User";
  const userEmail = user?.email ?? "user@wedplan.com";
  const initials = userName.slice(0, 2).toUpperCase();

  const menuItems = roleNavItems[role];

  return (
    <Sidebar collapsible="icon">
      {/* Logo */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip="WedPlan"
              render={<Link href="/" />}
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Heart className="size-4" />
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">WedPlan</span>
                <span className="text-xs text-muted-foreground">
                  {roleLabels[role]} dashboard
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarSeparator />

      {/* Menu links */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      render={<Link href={item.href} />}
                    >
                      <Icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Logged in user */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip={userName}>
              <Avatar size="sm">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{userName}</span>
                <span className="text-xs text-muted-foreground">
                  {userEmail}
                </span>
              </div>

              <Badge variant="secondary" className="ml-auto">
                {roleLabels[role]}
              </Badge>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};

export default DashboardSidebar;
