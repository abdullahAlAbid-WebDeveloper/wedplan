"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CalendarDays,
  Loader2,
  MapPin,
  MessageSquare,
  Store,
  Trash2,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { apiRequest } from "@/lib/api";
import { TBooking } from "@/types";

// Small helper: "2026-12-01" -> "12/1/2026"
function formatDate(value?: string) {
  if (!value) {
    return "—";
  }

  return new Date(value).toLocaleDateString();
}

// Color for each booking status.
function getStatusClass(status: string) {
  if (status === "accepted") {
    return "bg-green-50 text-green-700";
  }

  if (status === "rejected") {
    return "bg-red-50 text-red-700";
  }

  if (status === "cancelled") {
    return "bg-gray-100 text-gray-600";
  }

  return "bg-amber-50 text-amber-700";
}

const CustomerBookings = () => {
  const [bookings, setBookings] = useState<TBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // The booking shown inside the "View details" dialog.
  const [selectedBooking, setSelectedBooking] = useState<TBooking | null>(null);

  // The booking that is being deleted right now.
  const [deletingId, setDeletingId] = useState("");

  async function loadBookings() {
    setIsLoading(true);

    const result = await apiRequest("/bookings/mine");

    if (!result.ok) {
      toast.add({
        title: "Could not load your bookings",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setIsLoading(false);
      return;
    }

    setBookings(Array.isArray(result.data) ? result.data : []);
    setIsLoading(false);
  }

  // Load the customer's bookings when the page opens.
  useEffect(() => {
    loadBookings();
  }, []);

  async function handleDelete(booking: TBooking) {
    setDeletingId(booking._id);

    const result = await apiRequest(`/bookings/${booking._id}`, {
      method: "DELETE",
    });

    if (!result.ok) {
      toast.add({
        title: "Could not delete booking",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setDeletingId("");
      return;
    }

    // The server deleted it, so remove it from the list on the screen.
    setBookings((oldBookings) =>
      oldBookings.filter((item) => item._id !== booking._id),
    );
    setSelectedBooking(null);

    toast.add({
      title: "Booking deleted",
      description: "Your booking request has been deleted.",
      type: "success",
    });

    setDeletingId("");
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
            const isDeleting = deletingId === booking._id;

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

                    <Badge className={getStatusClass(booking.status)}>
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
                      onClick={() => handleDelete(booking)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                      {isDeleting ? "Deleting..." : "Delete"}
                    </Button>
                  ) : null}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Booking details dialog */}
      <Dialog
        open={selectedBooking !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedBooking(null);
          }
        }}
      >
        <DialogContent className="sm:max-w-md">
          {selectedBooking ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-[#3F3330]">
                  {selectedBooking.serviceName}
                </DialogTitle>
                <DialogDescription>
                  Booking details for this service.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7A6A62]">Status</span>
                  <Badge className={getStatusClass(selectedBooking.status)}>
                    {selectedBooking.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7A6A62]">Vendor</span>
                  <span className="font-medium text-[#3F3330]">
                    {selectedBooking.vendorName || "WedPlan Vendor"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7A6A62]">Event date</span>
                  <span className="font-medium text-[#3F3330]">
                    {formatDate(selectedBooking.eventDate)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7A6A62]">Event location</span>
                  <span className="text-right font-medium text-[#3F3330]">
                    {selectedBooking.eventLocation}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#7A6A62]">Requested on</span>
                  <span className="font-medium text-[#3F3330]">
                    {formatDate(selectedBooking.createdAt)}
                  </span>
                </div>

                <div className="space-y-1 rounded-lg bg-[#F6EDE6] p-3">
                  <p className="flex items-center gap-2 text-xs font-medium text-[#7A6A62]">
                    <MessageSquare className="size-3.5" />
                    Your message
                  </p>
                  <p className="text-[#3F3330]">
                    {selectedBooking.message || "No message added."}
                  </p>
                </div>
              </div>

              <DialogFooter>
                {selectedBooking.status === "pending" ? (
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(selectedBooking)}
                    disabled={deletingId === selectedBooking._id}
                  >
                    {deletingId === selectedBooking._id ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Trash2 className="size-4" />
                    )}
                    Delete Booking
                  </Button>
                ) : null}
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CustomerBookings;
