"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CalendarDays,
  Loader2,
  MapPin,
  Store,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import BookingDetailsDialog from "@/components/dashboard/customer/bookings/booking-details-dialog";
import { cancelBooking, getMyBookings } from "@/lib/bookings";
import { formatDate, getBookingStatusClass } from "@/lib/format";
import { TBooking } from "@/types";

const CustomerBookings = () => {
  const [bookings, setBookings] = useState<TBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // The booking shown inside the "View details" dialog.
  const [selectedBooking, setSelectedBooking] = useState<TBooking | null>(null);

  // The booking that is being cancelled right now.
  const [cancellingId, setCancellingId] = useState("");

  // Load the customer's bookings when the page opens.
  useEffect(() => {
    async function loadBookings() {
      setIsLoading(true);

      const result = await getMyBookings();

      if (!result.ok) {
        toast.add({
          title: "Could not load bookings",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setBookings(Array.isArray(result.data) ? result.data : []);
      setIsLoading(false);
    }

    loadBookings();
  }, []);

  async function handleCancel(booking: TBooking) {
    setCancellingId(booking._id);

    const result = await cancelBooking(booking._id);

    if (!result.ok) {
      toast.add({
        title: "Could not cancel booking",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setCancellingId("");
      return;
    }

    // The server changed the status to "cancelled", so update the list here too.
    setBookings((oldBookings) =>
      oldBookings.map((item) =>
        item._id === booking._id ? { ...item, status: "cancelled" } : item,
      ),
    );
    setSelectedBooking(null);

    toast.add({
      title: "Booking cancelled",
      description: "Your booking request has been cancelled.",
      type: "success",
    });

    setCancellingId("");
  }

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-6xl items-center gap-2 py-16 text-[#7A6A62]">
        <Loader2 className="size-5 animate-spin" />
        Loading your bookings...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <CalendarCheck className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">My Bookings</h1>
        <p className="text-[#7A6A62]">
          Here are all the booking requests you have sent to our vendors.
        </p>
      </div>

      {/* Empty state */}
      {bookings.length === 0 ? (
        <Card className="border-[#EADFD3]">
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#F6EDE6]">
              <CalendarCheck className="size-6 text-[#8B2E3F]" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-[#3F3330]">No bookings yet</p>
              <p className="text-sm text-[#7A6A62]">
                Browse wedding services and send your first booking request.
              </p>
            </div>
            <Button
              className="rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
              render={<Link href="/services" />}
            >
              Explore Wedding Services
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking) => {
            const isPending = booking.status === "pending";
            const isCancelling = cancellingId === booking._id;

            return (
              <Card
                key={booking._id}
                className="flex flex-col border-[#EADFD3]"
              >
                <CardHeader>
                  <div className="flex items-start gap-3">
                    {/* Service image */}
                    {booking.serviceImage ? (
                      <div
                        className="size-16 shrink-0 rounded-lg border border-[#EADFD3] bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${booking.serviceImage})`,
                        }}
                      />
                    ) : (
                      <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-[#F6EDE6]">
                        <Store className="size-6 text-[#8B2E3F]" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1 space-y-1">
                      <CardTitle className="truncate text-base text-[#3F3330]">
                        {booking.serviceName}
                      </CardTitle>
                      <p className="truncate text-sm text-[#7A6A62]">
                        Vendor: {booking.vendorName || "WedPlan Vendor"}
                      </p>
                    </div>

                    <Badge className={getBookingStatusClass(booking.status)}>
                      {booking.status}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 space-y-2 text-sm text-[#5C4F49]">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-[#8B2E3F]" />
                    Event date: {formatDate(booking.eventDate)}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="size-4 text-[#8B2E3F]" />
                    {booking.eventLocation}
                  </div>

                  <div className="text-xs text-[#7A6A62]">
                    Requested on {formatDate(booking.createdAt)}
                  </div>
                </CardContent>

                <CardFooter className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    variant="outline"
                    className="h-9 w-full flex-1 border-[#EADFD3] text-[#3F3330] hover:bg-[#F6EDE6]"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    View Details
                  </Button>

                  {isPending ? (
                    <Button
                      variant="destructive"
                      className="h-9 w-full flex-1"
                      onClick={() => handleCancel(booking)}
                      disabled={isCancelling}
                    >
                      {isCancelling ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <X className="size-4" />
                      )}
                      {isCancelling ? "Cancelling..." : "Cancel"}
                    </Button>
                  ) : null}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Booking details dialog */}
      <BookingDetailsDialog
        booking={selectedBooking}
        isCancelling={
          Boolean(selectedBooking) && cancellingId === selectedBooking?._id
        }
        onClose={() => setSelectedBooking(null)}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default CustomerBookings;
