"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Loader2, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { apiRequest } from "@/lib/api";
import { TBooking } from "@/types";

// "2026-12-01" -> "12/1/2026"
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

const AdminBookingsTable = () => {
  const [bookings, setBookings] = useState<TBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function loadBookings() {
      const result = await apiRequest("/bookings");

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
      (booking.serviceName || "").toLowerCase().includes(text) ||
      (booking.vendorName || "").toLowerCase().includes(text);

    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-32 text-center">
            <span className="inline-flex items-center gap-2 text-[#7A6A62]">
              <Loader2 className="size-4 animate-spin" />
              Loading bookings...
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
              <p className="font-medium text-[#3F3330]">No bookings found</p>
              <p className="text-sm text-[#7A6A62]">
                Try a different search or status filter.
              </p>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return filteredBookings.map((booking) => (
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
            {booking.vendorName || "WedPlan Vendor"}
          </p>
        </TableCell>

        <TableCell className="text-[#5C4F49]">
          {formatDate(booking.eventDate)}
        </TableCell>

        <TableCell className="text-[#5C4F49]">
          {booking.eventLocation}
        </TableCell>

        <TableCell>
          <Badge className={getStatusClass(booking.status)}>
            {booking.status}
          </Badge>
        </TableCell>

        <TableCell className="text-[#5C4F49]">
          {formatDate(booking.createdAt)}
        </TableCell>
      </TableRow>
    ));
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <CalendarCheck className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Bookings</h1>
        <p className="text-[#7A6A62]">
          View every booking request sent by customers to vendors.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">All bookings</CardTitle>
          <CardDescription>
            Search by customer, service or vendor and filter by status.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and status filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                className="h-10 border-[#EADFD3] bg-[#FFFBF7] pl-9"
                placeholder="Search by customer, service or vendor"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <NativeSelect
              className="h-10 w-full sm:w-44 [&_select]:h-10 [&_select]:bg-[#FFFBF7]"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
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
                  <TableHead className="text-[#7A6A62]">Requested</TableHead>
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

export default AdminBookingsTable;
