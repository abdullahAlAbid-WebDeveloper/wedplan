import { LucideIcon } from "lucide-react";

export type TDashboardRole = "customer" | "vendor" | "admin";


export type TDashBoardSideberItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};


export type TDashboardSidebarProps = {
  role?: TDashboardRole;
  user?: {
    name: string;
    email: string;
    role:"admin"|"customer"| "vendor"
  };
};

export type TService = {
  _id: string;
  title: string;
  category: string;
  price: number;
  location: string;
  description: string;
  image?: string;
  status: string;
  createdAt: string;
  vendorId: string;
  vendorName?: string;
  vendorEmail?: string;
};




