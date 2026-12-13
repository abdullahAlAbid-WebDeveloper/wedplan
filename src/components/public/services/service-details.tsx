"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CalendarDays,
  Crown,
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
import { getServiceById } from "@/lib/services";
import { TService } from "@/types";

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
  // Which image is shown in the gallery. 0 is the first image.
  const [activeImage, setActiveImage] = useState(0);

  // Load the service when the page opens.
  useEffect(() => {
    async function loadService() {
      try {
        const data = await getServiceById(id);
        setService(data);
        setActiveImage(0);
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

  // Returns why this user is not allowed to book. Empty text means "allowed".
  function getBookingBlockReason() {
    if (!service) {
      return "This service is not available.";
    }

    // Only approved and available services can be booked.
    if (service.status !== "approved" || service.isAvailable === false) {
      return "This service is not available for booking right now.";
    }

    // Not logged in: allowed, because clicking Book Now sends them to sign in.
    if (!user) {
      return "";
    }

    // Admins cannot send customer booking requests.
    if (user.role === "admin") {
      return "Admin accounts cannot send booking requests.";
    }

    // A vendor cannot book their own service.
    if (user.role === "vendor" && service.vendorId === user.id) {
      return "This is your own service, so you cannot book it.";
    }

    return "";
  }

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

    // The user is not allowed to book this service.
    const blockReason = getBookingBlockReason();

    if (blockReason !== "") {
      toast.add({
        title: "Cannot book this service",
        description: blockReason,
        type: "error",
      });
      return;
    }

    // Open the form. The server checks the booking rules again on submit.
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

  // Use the images array when it exists, otherwise fall back to the single image.
  const galleryImages =
    service.images && service.images.length > 0
      ? service.images
      : service.image
        ? [service.image]
        : [];

  // Empty text means the user can book this service.
  const bookingBlockReason = getBookingBlockReason();

  // The small account box under the price.
  let accountBox;

  if (isPending) {
    accountBox = (
      <p className="flex items-center gap-2 text-sm text-[#7A6A62]">
        <Loader2 className="size-4 animate-spin" />
        Loading your account...
      </p>
    );
  } else if (user) {
    accountBox = (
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
          <p className="truncate text-xs text-[#7A6A62]">{user.email}</p>
        </div>
      </div>
    );
  } else {
    accountBox = (
      <p className="text-sm text-[#7A6A62]">
        Please sign in to book this service.
      </p>
    );
  }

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
          {/* Service images */}
          <div className="space-y-3">
            {galleryImages.length > 0 ? (
              <>
                {/* Big image */}
                <div
                  className="h-80 w-full rounded-2xl bg-cover bg-center lg:h-120"
                  style={{
                    backgroundImage: `url(${galleryImages[activeImage]})`,
                  }}
                />

                {/* Small thumbnails, only if there is more than one image */}
                {galleryImages.length > 1 && (
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {galleryImages.map((image, index) => (
                      <button
                        key={image + index}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        className={
                          index === activeImage
                            ? "size-20 shrink-0 rounded-lg border-2 border-[#8B2E3F] bg-cover bg-center"
                            : "size-20 shrink-0 rounded-lg border-2 border-transparent bg-cover bg-center opacity-70 hover:opacity-100"
                        }
                        style={{ backgroundImage: `url(${image})` }}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-80 w-full items-center justify-center rounded-2xl bg-[#F6EDE6] lg:h-120">
                <Store className="size-16 text-[#8B2E3F]" />
              </div>
            )}
          </div>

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
            {accountBox}

            <Button
              className="h-11 rounded-full bg-[#8B2E3F] px-6 text-white hover:bg-[#742535]"
              onClick={handleBookNow}
              disabled={isPending || bookingBlockReason !== ""}
            >
              <CalendarCheck />
              Book Now
            </Button>

            {/* Tell the user why the Book Now button is disabled */}
            {bookingBlockReason !== "" && (
              <p className="rounded-lg border border-[#EADFD3] bg-[#F6EDE6] px-3 py-2 text-sm text-[#7A6A62]">
                {bookingBlockReason}
              </p>
            )}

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
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-[#3F3330]">
                    {service.vendorName || "WedPlan Vendor"}
                  </p>

                  {service.vendorIsPremium ? (
                    <Badge className="gap-1 bg-[#C9A24B] text-white hover:bg-[#C9A24B]">
                      <Crown className="size-3" />
                      Premium Vendor
                    </Badge>
                  ) : null}
                </div>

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
