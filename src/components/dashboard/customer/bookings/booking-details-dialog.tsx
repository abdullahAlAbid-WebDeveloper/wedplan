"use client";

import { Loader2, MessageSquare, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate, getBookingStatusClass } from "@/lib/format";
import { TBooking } from "@/types";

type BookingDetailsDialogProps = {
  booking: TBooking | null;
  isDeleting: boolean;
  onClose: () => void;
  onDelete: (booking: TBooking) => void;
};

// The "View Details" popup used on the customer bookings page.
const BookingDetailsDialog = ({
  booking,
  isDeleting,
  onClose,
  onDelete,
}: BookingDetailsDialogProps) => {
  return (
    <Dialog
      open={booking !== null}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        {booking ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-[#3F3330]">
                {booking.serviceName}
              </DialogTitle>
              <DialogDescription>
                Booking details for this service.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Status</span>
                <Badge className={getBookingStatusClass(booking.status)}>
                  {booking.status}
                </Badge>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Vendor</span>
                <span className="font-medium text-[#3F3330]">
                  {booking.vendorName || "WedPlan Vendor"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Event date</span>
                <span className="font-medium text-[#3F3330]">
                  {formatDate(booking.eventDate)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Event location</span>
                <span className="text-right font-medium text-[#3F3330]">
                  {booking.eventLocation}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[#7A6A62]">Requested on</span>
                <span className="font-medium text-[#3F3330]">
                  {formatDate(booking.createdAt)}
                </span>
              </div>

              <div className="space-y-1 rounded-lg bg-[#F6EDE6] p-3">
                <p className="flex items-center gap-2 text-xs font-medium text-[#7A6A62]">
                  <MessageSquare className="size-3.5" />
                  Your message
                </p>
                <p className="text-[#3F3330]">
                  {booking.message || "No message added."}
                </p>
              </div>
            </div>

            <DialogFooter>
              {booking.status === "pending" ? (
                <Button
                  variant="destructive"
                  onClick={() => onDelete(booking)}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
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
  );
};

export default BookingDetailsDialog;
