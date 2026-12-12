"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarCheck, Loader2, Store } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { createBooking, savePendingBooking } from "@/lib/bookings";
import { useSession } from "@/lib/auth-client";
import { TService } from "@/types";

type TBookingFormProps = {
  service: TService;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const BookingForm = ({ service, open, onOpenChange }: TBookingFormProps) => {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;
  const [isBooking, setIsBooking] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // No logged in user, so ask them to sign in first.
    if (!user) {
      onOpenChange(false);
      router.push("/sign-in");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsBooking(true);

    const booking = {
      serviceId: service._id,
      eventDate: String(formData.get("eventDate") || ""),
      eventLocation: String(formData.get("eventLocation") || ""),
      message: String(formData.get("message") || ""),
    };

    const result = await createBooking(booking);

    // The server says the free limit is finished, so pay first.
    if (result.data?.code === "PREMIUM_REQUIRED") {
      // Remember this booking so it is added after payment.
      savePendingBooking(booking);

      toast.add({
        title: "Payment required",
        description:
          result.data?.message ||
          "You have used your free bookings. After payment your booking will be added automatically.",
        type: "warning",
      });
      onOpenChange(false);
      setIsBooking(false);
      router.push("/dashboard/customer/premium");
      return;
    }

    if (!result.ok) {
      toast.add({
        title: "Could not send booking request",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setIsBooking(false);
      return;
    }

    toast.add({
      title: "Booking request sent",
      description: "The vendor will review your request soon.",
      type: "success",
    });

    form.reset();
    onOpenChange(false);
    setIsBooking(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto border border-[#EADFD3] bg-[#FFFBF7] p-0 text-[#3F3330] sm:max-w-lg">
        {/* Heading */}
        <DialogHeader className="space-y-1 border-b border-[#EADFD3] bg-[#F6EDE6] px-5 py-4 sm:px-6">
          <DialogTitle className="text-lg font-semibold text-[#3F3330]">
            Send a booking request
          </DialogTitle>
          <DialogDescription className="text-[#7A6A62]">
            Share your wedding date and the vendor will accept or reject your
            request from their dashboard.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5 sm:px-6">
          {/* Selected service summary */}
          <div className="flex items-center gap-3 rounded-xl border border-[#EADFD3] bg-white p-3">
            {service.image ? (
              <div
                className="size-14 shrink-0 rounded-lg bg-cover bg-center"
                style={{ backgroundImage: `url(${service.image})` }}
              />
            ) : (
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-[#F6EDE6]">
                <Store className="size-5 text-[#8B2E3F]" />
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate font-medium text-[#3F3330]">
                {service.title}
              </p>
              <p className="truncate text-sm text-[#7A6A62]">
                {service.vendorName || "WedPlan Vendor"} • ${service.price}
              </p>
            </div>
          </div>

          {/* Who is sending this request, taken from useSession */}
          {user && (
            <div className="rounded-xl border border-[#EADFD3] bg-white px-3 py-2">
              <p className="text-xs text-[#7A6A62]">Booking as</p>
              <p className="truncate text-sm font-medium text-[#3F3330]">
                {user.name} • {user.email}
              </p>
            </div>
          )}

          {/* Event date */}
          <div className="space-y-2">
            <Label htmlFor="eventDate" className="text-[#3F3330]">
              Event Date
            </Label>
            <Input
              id="eventDate"
              name="eventDate"
              type="date"
              required
              className="h-10 border-[#EADFD3] bg-white"
            />
          </div>

          {/* Event location */}
          <div className="space-y-2">
            <Label htmlFor="eventLocation" className="text-[#3F3330]">
              Event Location
            </Label>
            <Input
              id="eventLocation"
              name="eventLocation"
              placeholder="Dhaka, Bangladesh"
              required
              className="h-10 border-[#EADFD3] bg-white"
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-[#3F3330]">
              Additional Message
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell the vendor about your wedding plan..."
              className="min-h-24 border-[#EADFD3] bg-white"
            />
          </div>

          <p className="rounded-lg border border-[#EADFD3] bg-[#F6EDE6] px-3 py-2 text-xs text-[#7A6A62]">
            Free customers can send up to 3 booking requests. If your free
            limit is finished, you will go to the payment page and this booking
            will be added automatically after payment.
          </p>

          <Button
            type="submit"
            disabled={isBooking}
            className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          >
            {isBooking ? (
              <Loader2 className="animate-spin" />
            ) : (
              <CalendarCheck />
            )}
            {isBooking ? "Sending request..." : "Send Booking Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingForm;
