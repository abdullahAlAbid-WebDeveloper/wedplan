"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Loader2,
  Mail,
  MapPin,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import { TService } from "@/types";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

const ServiceDetails = () => {
  const params = useParams();
  const id = String(params.id || "");

  const [service, setService] = useState<TService | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadService() {
      try {
        const response = await fetch(`${API_URL}/services`);

        if (!response.ok) {
          throw new Error();
        }

        const data: TService[] = await response.json();
        let foundService: TService | null = null;

        for (const item of data) {
          if (item._id === id) {
            foundService = item;
          }
        }

        setService(foundService);
      } catch {
        toast.add({
          title: "Could not load service",
          description: "Make sure the backend server is running.",
          type: "error",
        });
      }

      setIsLoading(false);
    }

    loadService();
  }, [id]);

  if (isLoading) {
    return (
      <main className="flex min-h-100 items-center justify-center gap-2 bg-[#FFFBF7] text-[#7A6A62]">
        <Loader2 className="size-5 animate-spin" />
        Loading service...
      </main>
    );
  }

  if (!service) {
    return (
      <main className="bg-[#FFFBF7] px-4 py-20">
        <div className="mx-auto max-w-lg rounded-xl border border-[#EADFD3] bg-white p-10 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
            <Store className="size-5 text-[#8B2E3F]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#3F3330]">
            Service not found
          </h1>
          <p className="mt-2 text-sm text-[#7A6A62]">
            This service may have been removed or is not available.
          </p>
          <Button
            className="mt-5 rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
            render={<Link href="/services" />}
          >
            Back to Services
          </Button>
        </div>
      </main>
    );
  }

  const createdDate = service.createdAt
    ? new Date(service.createdAt).toLocaleDateString()
    : "Not available";

  return (
    <main className="bg-[#FFFBF7]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#8B2E3F] hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to Services
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          {/* Service image */}
          {service.image ? (
            <div
              className="h-80 w-full rounded-2xl bg-cover bg-center lg:h-full"
              style={{ backgroundImage: `url(${service.image})` }}
            />
          ) : (
            <div className="flex h-80 w-full items-center justify-center rounded-2xl bg-[#F6EDE6] lg:h-full">
              <Store className="size-16 text-[#8B2E3F]" />
            </div>
          )}

          {/* Service information */}
          <div className="space-y-5">
            <Badge className="bg-[#F6EDE6] text-[#8B2E3F] hover:bg-[#F6EDE6]">
              {service.category}
            </Badge>

            <h1 className="text-3xl font-bold text-[#3F3330] sm:text-4xl">
              {service.title}
            </h1>

            <p className="text-2xl font-semibold text-[#8B2E3F]">
              ${service.price}
            </p>

            <div className="flex items-center gap-2 text-[#5C4F49]">
              <MapPin className="size-4 text-[#8B2E3F]" />
              {service.location}
            </div>

            <Separator className="bg-[#EADFD3]" />

            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-[#3F3330]">
                About this service
              </h2>
              <p className="whitespace-pre-line text-[#5C4F49]">
                {service.description}
              </p>
            </div>

            <Separator className="bg-[#EADFD3]" />

            <Card className="border-[#EADFD3]">
              <CardHeader>
                <CardTitle className="text-[#3F3330]">Provided by</CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">
                <p className="font-medium text-[#3F3330]">
                  {service.vendorName || "WedPlan Vendor"}
                </p>

                {service.vendorEmail && (
                  <p className="flex items-center gap-2 text-sm text-[#7A6A62]">
                    <Mail className="size-4 text-[#8B2E3F]" />
                    {service.vendorEmail}
                  </p>
                )}
              </CardContent>
            </Card>

            <p className="flex items-center gap-2 text-sm text-[#7A6A62]">
              <CalendarDays className="size-4 text-[#8B2E3F]" />
              Added on {createdDate}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ServiceDetails;
