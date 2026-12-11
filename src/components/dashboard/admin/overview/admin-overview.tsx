"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  LayoutDashboard,
  Loader2,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { apiRequest } from "@/lib/api";

type AdminStats = {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalServices: number;
  pendingServices: number;
  totalTransactions: number;
};

const AdminOverview = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const result = await apiRequest("/admin/stats");

      if (!result.ok) {
        toast.add({
          title: "Could not load dashboard",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setStats(result.data);
      setIsLoading(false);
    }

    loadStats();
  }, []);

  // The six cards shown on the dashboard.
  const cards = [
    {
      title: "Total Users",
      value: stats?.totalUsers ?? 0,
      icon: Users,
    },
    {
      title: "Total Vendors",
      value: stats?.totalVendors ?? 0,
      icon: Store,
    },
    {
      title: "Total Customers",
      value: stats?.totalCustomers ?? 0,
      icon: ShoppingBag,
    },
    {
      title: "Total Services",
      value: stats?.totalServices ?? 0,
      icon: LayoutDashboard,
    },
    {
      title: "Pending Services",
      value: stats?.pendingServices ?? 0,
      icon: ShieldCheck,
    },
    {
      title: "Total Transactions",
      value: stats?.totalTransactions ?? 0,
      icon: CreditCard,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <LayoutDashboard className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Admin Dashboard</h1>
        <p className="text-[#7A6A62]">
          A quick look at the users, services and payments on WedPlan.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 py-16 text-[#7A6A62]">
          <Loader2 className="size-5 animate-spin" />
          Loading dashboard...
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Card key={card.title} className="border-[#EADFD3]">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#F6EDE6]">
                      <Icon className="size-5 text-[#8B2E3F]" />
                    </div>

                    {card.title === "Pending Services" &&
                    card.value > 0 ? (
                      <Badge className="bg-amber-50 text-amber-700">
                        Needs review
                      </Badge>
                    ) : null}
                  </div>

                  <CardTitle className="text-sm font-medium text-[#7A6A62]">
                    {card.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-3xl font-bold text-[#3F3330]">
                    {card.value}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminOverview;
