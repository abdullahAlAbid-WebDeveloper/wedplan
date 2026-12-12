"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Loader2, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { getVendorBookings, updateBookingStatus } from "@/lib/bookings";
import { formatDate, getBookingStatusClass } from "@/lib/format";
import { TBooking } from "@/types";

const VendorBookingsTable = () => {
  const [bookings, setBookings] = useState<TBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [processingId, setProcessingId] = useState("");

  useEffect(() => {
    async function loadBookings() {
      const result = await getVendorBookings();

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

  // Keep only the bookings that match the search text and selected status.
  const filteredBookings = bookings.filter((booking) => {
    const text = search.toLowerCase();

    const matchesSearch =
      (booking.customerName || "").toLowerCase().includes(text) ||
      (booking.customerEmail || "").toLowerCase().includes(text) ||
      (booking.serviceName || "").toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Ask the backend to accept or reject a booking request.
  async function changeStatus(id: string, status: string) {
    setProcessingId(id);

    const result = await updateBookingStatus(id, status);

    if (!result.ok) {
      toast.add({
        title: "Could not update booking",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setProcessingId("");
      return;
    }

    // Update the row on this page without reloading.
    setBookings((oldBookings) =>
      oldBookings.map((booking) =>
        booking._id === id ? { ...booking, status } : booking,
      ),
    );

    toast.add({
      title: `Booking ${status}`,
      description: "The customer can see the new status on their dashboard.",
      type: "success",
    });

    setProcessingId("");
  }

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-32 text-center">
            <span className="inline-flex items-center gap-2 text-[#7A6A62]">
              <Loader2 className="size-4 animate-spin" />
              Loading booking requests...
            </span>
          </TableCell>
        </TableRow>
      );
    }

    if (filteredBookings.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-40 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
                <CalendarCheck className="size-5 text-[#8B2E3F]" />
              </div>
              <p className="font-medium text-[#3F3330]">
                No booking requests found
              </p>
              <p className="text-sm text-[#7A6A62]">
                Try a different search or status filter.
              </p>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return filteredBookings.map((booking) => {
      const isPending = booking.status === "pending";
      const isWorking = processingId === booking._id;

      return (
        <TableRow key={booking._id}>
          <TableCell>
            <p className="font-medium text-[#3F3330]">
              {booking.customerName || "Customer"}
            </p>
            <p className="max-w-[180px] truncate text-xs text-[#7A6A62]">
              {booking.customerEmail || ""}
            </p>
          </TableCell>

          <TableCell>
            <p className="font-medium text-[#3F3330]">{booking.serviceName}</p>
            <p className="max-w-[180px] truncate text-xs text-[#7A6A62]">
              {booking.message || "No message"}
            </p>
          </TableCell>

          <TableCell className="text-[#5C4F49]">
            {formatDate(booking.eventDate)}
          </TableCell>

          <TableCell className="text-[#5C4F49]">
            {booking.eventLocation}
          </TableCell>

          <TableCell>
            <Badge className={getBookingStatusClass(booking.status)}>
              {booking.status}
            </Badge>
          </TableCell>

          <TableCell>
            {isPending ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  disabled={isWorking}
                  onClick={() => changeStatus(booking._id, "accepted")}
                  className="rounded-full bg-green-600 text-white hover:bg-green-700"
                >
                  {isWorking ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : null}
                  Accept
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  disabled={isWorking}
                  onClick={() => changeStatus(booking._id, "rejected")}
                  className="rounded-full border-[#EADFD3] text-[#8B2E3F]"
                >
                  Reject
                </Button>
              </div>
            ) : (
              <span className="text-xs text-[#7A6A62]">Already processed</span>
            )}
          </TableCell>
        </TableRow>
      );
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <CalendarCheck className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">
          Booking Requests
        </h1>
        <p className="text-[#7A6A62]">
          Accept or reject the booking requests customers sent to you.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">
            Requests for your services
          </CardTitle>
          <CardDescription>
            Only pending requests can be accepted or rejected.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and status filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                className="h-10 border-[#EADFD3] bg-[#FFFBF7] pl-9"
                placeholder="Search by customer or service"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <NativeSelect
              className="h-10 w-full sm:w-44 [&_select]:h-10 [&_select]:bg-[#FFFBF7]"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <NativeSelectOption value="all">
                All statuses
              </NativeSelectOption>
              <NativeSelectOption value="pending">Pending</NativeSelectOption>
              <NativeSelectOption value="accepted">Accepted</NativeSelectOption>
              <NativeSelectOption value="rejected">Rejected</NativeSelectOption>
              <NativeSelectOption value="cancelled">
                Cancelled
              </NativeSelectOption>
            </NativeSelect>
          </div>

          {/* Bookings table */}
          <div className="rounded-xl border border-[#EADFD3]">
            <Table className="[&_td]:px-3 [&_th]:px-3">
              <TableHeader>
                <TableRow className="bg-[#FFFBF7] hover:bg-[#FFFBF7]">
                  <TableHead className="text-[#7A6A62]">Customer</TableHead>
                  <TableHead className="text-[#7A6A62]">Service</TableHead>
                  <TableHead className="text-[#7A6A62]">Event date</TableHead>
                  <TableHead className="text-[#7A6A62]">Location</TableHead>
                  <TableHead className="text-[#7A6A62]">Status</TableHead>
                  <TableHead className="text-[#7A6A62]">Action</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>{renderRows()}</TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorBookingsTable;
