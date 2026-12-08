"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CalendarDays,
  Loader2,
  Mail,
  MapPin,
  Store,
  User,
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
import BookingForm from "@/components/public/services/booking-form";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/lib/auth-client";
import { TService } from "@/types";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

const ServiceDetails = () => {
  // Read the service id from the URL: /services/[id]
  const params = useParams();
  const router = useRouter();
  const id = String(params.id || "");

  // Session = the logged in user. isPending is true while it is loading.
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [service, setService] = useState<TService | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Load the service when the page opens.
  useEffect(() => {
    async function loadService() {
      try {
        const response = await fetch(`${API_URL}/services/${id}`);

        if (!response.ok) {
          setService(null);
        } else {
          const data: TService = await response.json();
          setService(data);
        }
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

  // Runs when the customer clicks "Book Now".
  function handleBookNow() {
    // Still loading the session, so wait.
    if (isPending) {
      return;
    }

    // Not logged in, so send to the sign in page.
    if (!user) {
      router.push("/sign-in");
      return;
    }

    // Open the form. The server checks the free booking limit when the
    // customer submits it.
    setIsBookingOpen(true);
  }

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

            {/* Logged in user info, taken from useSession */}
            {isPending ? (
              <p className="flex items-center gap-2 text-sm text-[#7A6A62]">
                <Loader2 className="size-4 animate-spin" />
                Loading your account...
              </p>
            ) : user ? (
              <div className="flex items-center gap-3 rounded-xl border border-[#EADFD3] bg-white p-3">
                {user.image ? (
                  <div
                    className="size-10 shrink-0 rounded-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${user.image})` }}
                  />
                ) : (
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F6EDE6]">
                    <User className="size-5 text-[#8B2E3F]" />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#3F3330]">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-[#7A6A62]">
                    {user.email}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#7A6A62]">
                Please sign in to book this service.
              </p>
            )}

            <Button
              className="h-11 rounded-full bg-[#8B2E3F] px-6 text-white hover:bg-[#742535]"
              onClick={handleBookNow}
              disabled={isPending}
            >
              <CalendarCheck />
              Book Now
            </Button>

            {/* Booking form */}
            <BookingForm
              service={service}
              open={isBookingOpen}
              onOpenChange={setIsBookingOpen}
            />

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
