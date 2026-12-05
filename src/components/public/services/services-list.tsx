"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, PlusCircle, Sparkles, Store } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import ServiceCard from "@/components/public/services/service-card";
import { TService } from "@/types";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

const ServicesList = () => {
  const [services, setServices] = useState<TService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await fetch(`${API_URL}/services`);

        if (!response.ok) {
          throw new Error();
        }

        const data: TService[] = await response.json();
        setServices(data);
      } catch {
        toast.add({
          title: "Could not load services",
          description: "Make sure the backend server is running.",
          type: "error",
        });
      }

      setIsLoading(false);
    }

    loadServices();
  }, []);

  return (
    <main className="bg-[#FFFBF7]">
      {/* Page heading */}
      <section className="bg-[#F6EDE6]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-4">
              <Badge className="bg-white text-[#8B2E3F] hover:bg-white">
                <Sparkles className="size-3.5" />
                Wedding Services
              </Badge>

              <h1 className="max-w-3xl text-4xl font-bold text-[#3F3330] sm:text-5xl">
                Find trusted vendors for your big day
              </h1>

              <p className="max-w-2xl text-[#7A6A62]">
                Browse photographers, venues, caterers, decorators and more.
                Choose the perfect team for your wedding.
              </p>
            </div>

            <Button
              className="h-10 rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
              render={<Link href="/dashboard/vendor/services/new" />}
            >
              <PlusCircle />
              Add Your Service
            </Button>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-[#3F3330]">
              Available Services
            </h2>
            <p className="text-sm text-[#7A6A62]">
              Explore services from our wedding vendors.
            </p>
          </div>

          {!isLoading && services.length > 0 && (
            <p className="text-sm text-[#7A6A62]">
              {services.length} services found
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-[#7A6A62]">
            <Loader2 className="size-5 animate-spin" />
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-[#EADFD3] bg-white py-20 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
              <Store className="size-5 text-[#8B2E3F]" />
            </div>
            <p className="font-medium text-[#3F3330]">
              No services available yet
            </p>
            <p className="text-sm text-[#7A6A62]">
              Add your service and be the first vendor on WedPlan.
            </p>
            <Button
              className="rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
              render={<Link href="/dashboard/vendor/services/new" />}
            >
              <PlusCircle />
              Add Your Service
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default ServicesList;
