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

export type TBooking = {
  _id: string;
  serviceId: string;
  serviceName: string;
  serviceImage?: string;
  vendorId: string;
  vendorName?: string;
  customerEmail: string;
  customerName?: string;
  eventDate: string;
  eventLocation: string;
  message?: string;
  status: string;
  createdAt: string;
};

export type TTransaction = {
  _id: string;
  vendorId?: string | null;
  vendorName?: string;
  vendorEmail?: string;
  plan: string;
  amount: number;
  currency: string;
  stripeSessionId?: string;
  status: string;
  createdAt: string;
};

export type TService = {
  _id: string;
  title: string;
  category: string;
  price: number;
  location: string;
  description: string;
  image?: string;
  images?: string[];
  status: string;
  isAvailable?: boolean;
  createdAt: string;
  vendorId: string;
  vendorName?: string;
  vendorEmail?: string;
  vendorIsPremium?: boolean;
};




