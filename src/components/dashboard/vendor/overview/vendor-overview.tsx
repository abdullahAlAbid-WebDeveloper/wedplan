"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  Check,
  Crown,
  Loader2,
  LayoutDashboard,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { getVendorStats } from "@/lib/stats";

type VendorStats = {
  totalServices: number;
  activeServices: number;
  pendingBookings: number;
  acceptedBookings: number;
  subscriptionPlan: string;
};

const VendorOverview = () => {
  const [stats, setStats] = useState<VendorStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const result = await getVendorStats();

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

  // The four number cards shown on the dashboard.
  const cards = [
    {
      title: "Total Services",
      value: stats?.totalServices ?? 0,
      icon: Store,
    },
    {
      title: "Active Services",
      value: stats?.activeServices ?? 0,
      icon: Check,
    },
    {
      title: "Pending Booking Requests",
      value: stats?.pendingBookings ?? 0,
      icon: CalendarClock,
    },
    {
      title: "Accepted Bookings",
      value: stats?.acceptedBookings ?? 0,
      icon: CalendarCheck,
    },
  ];

  const planName =
    stats?.subscriptionPlan === "premium" ? "Premium Plan" : "Free Plan";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <LayoutDashboard className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Vendor Dashboard</h1>
        <p className="text-[#7A6A62]">
          A quick look at your services, booking requests and plan.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 py-16 text-[#7A6A62]">
          <Loader2 className="size-5 animate-spin" />
          Loading dashboard...
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <Card key={card.title} className="border-[#EADFD3]">
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-full bg-[#F6EDE6]">
                      <Icon className="size-5 text-[#8B2E3F]" />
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

          {/* Current subscription plan */}
          <Card className="border-[#EADFD3] bg-[#F6EDE6]">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <CardDescription>Current Subscription Plan</CardDescription>
                  <CardTitle className="flex items-center gap-2 text-2xl text-[#3F3330]">
                    {planName}
                    <Badge variant="secondary">
                      {planName === "Premium Plan" ? "Premium Vendor" : "Active"}
                    </Badge>
                  </CardTitle>
                </div>
                <Crown className="size-9 text-[#C9A24B]" />
              </div>
            </CardHeader>

            <CardContent className="text-sm text-[#7A6A62]">
              {planName === "Premium Plan"
                ? "You can publish unlimited services."
                : "Free vendors can publish up to 3 active services."}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default VendorOverview;
