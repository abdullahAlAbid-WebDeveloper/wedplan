"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Store } from "lucide-react";

import { Button } from "@/components/ui/button";
import FadeIn from "@/components/public/home/fade-in";
import ServiceCard from "@/components/public/services/service-card";
import { useSession } from "@/lib/auth-client";
import { getPublicServices } from "@/lib/services";
import { TService } from "@/types";

const FeaturedServices = () => {
  const { data: session } = useSession();
  const [services, setServices] = useState<TService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getPublicServices();
        // Only show approved and active services, and only the first six.
        const approved = data
          .filter((service) => service.status === "approved")
          .slice(0, 6);

        setServices(approved);
      } catch {
        setServices([]);
      }

      setIsLoading(false);
    }

    loadServices();
  }, []);

  return (
    <section className="bg-[#FFFBF7]">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-[#3F3330]">
              Featured Wedding Services
            </h2>
            <p className="text-[#7A6A62]">
              Handpicked vendors who can make your celebration unforgettable.
            </p>
          </div>

          <Button
            variant="outline"
            className="rounded-full border-[#EADFD3] text-[#8B2E3F] hover:bg-[#F6EDE6]"
            render={<Link href="/services" />}
          >
            View All Services
            <ArrowRight />
          </Button>
        </FadeIn>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-[#7A6A62]">
            <Loader2 className="size-5 animate-spin" />
            Loading featured services...
          </div>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#EADFD3] bg-white py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
              <Store className="size-5 text-[#8B2E3F]" />
            </div>
            <p className="font-medium text-[#3F3330]">
              No featured services yet
            </p>
            <p className="text-sm text-[#7A6A62]">
              Approved vendor services will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service._id} delay={index * 0.05}>
                <ServiceCard
                  service={service}
                  isSignedIn={Boolean(session?.user)}
                />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedServices;
