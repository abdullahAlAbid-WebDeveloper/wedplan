"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  CalendarX,
  Check,
  LayoutDashboard,
  Loader2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { apiRequest } from "@/lib/api";

type CustomerStats = {
  totalBookings: number;
  pendingBookings: number;
  acceptedBookings: number;
  rejectedBookings: number;
};

const CustomerOverview = () => {
  const [stats, setStats] = useState<CustomerStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const result = await apiRequest("/customers/stats");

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

  // The four cards shown on the dashboard.
  const cards = [
    {
      title: "Total Booking Requests",
      value: stats?.totalBookings ?? 0,
      icon: CalendarCheck,
    },
    {
      title: "Pending Bookings",
      value: stats?.pendingBookings ?? 0,
      icon: CalendarClock,
    },
    {
      title: "Accepted Bookings",
      value: stats?.acceptedBookings ?? 0,
      icon: Check,
    },
    {
      title: "Rejected Bookings",
      value: stats?.rejectedBookings ?? 0,
      icon: CalendarX,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <LayoutDashboard className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">
          Customer Dashboard
        </h1>
        <p className="text-[#7A6A62]">
          A quick look at all the booking requests you have sent.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center gap-2 py-16 text-[#7A6A62]">
          <Loader2 className="size-5 animate-spin" />
          Loading dashboard...
        </div>
      ) : (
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
      )}
    </div>
  );
};

export default CustomerOverview;
