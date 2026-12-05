"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, PlusCircle, Store } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_SERVER_PORT || "http://localhost:5000";

type Service = {
  _id: string;
  title: string;
  category: string;
  price: number;
  location: string;
  description: string;
  status: string;
  createdAt: string;
  vendorId: string;
};

function getStatusClass(status: string) {
  if (status === "approved") {
    return "bg-green-50 text-green-700";
  }

  if (status === "rejected") {
    return "bg-red-50 text-red-700";
  }

  return "bg-[#F6EDE6] text-[#8B2E3F]";
}

const VendorServicesTable = () => {
  const { data: session } = useSession();
  const userId = session?.user?.id;

  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      if (!userId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const response = await fetch(`${API_URL}/services`);

        if (!response.ok) {
          throw new Error();
        }

        const data: Service[] = await response.json();
        const myServices: Service[] = [];

        // Keep only the services that belong to this vendor.
        for (const service of data) {
          if (service.vendorId === userId) {
            myServices.push(service);
          }
        }

        setServices(myServices);
      } catch {
        toast.add({
          title: "Something went wrong",
          description: "Could not load your services.",
          type: "error",
        });
      }

      setIsLoading(false);
    }

    loadServices();
  }, [userId]);

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-32 text-center">
            <span className="inline-flex items-center gap-2 text-[#7A6A62]">
              <Loader2 className="size-4 animate-spin" />
              Loading services...
            </span>
          </TableCell>
        </TableRow>
      );
    }

    if (services.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-40 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
                <Store className="size-5 text-[#8B2E3F]" />
              </div>

              <div>
                <p className="font-medium text-[#3F3330]">No services yet</p>
                <p className="text-sm text-[#7A6A62]">
                  Add your first service to start receiving bookings.
                </p>
              </div>

              <Button
                className="rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                render={<Link href="/dashboard/vendor/services/new" />}
              >
                <PlusCircle />
                Add Service
              </Button>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return services.map((service) => {
      const status = service.status || "pending";
      const createdDate = service.createdAt
        ? new Date(service.createdAt).toLocaleDateString()
        : "—";

      return (
        <TableRow key={service._id}>
          <TableCell>
            <p className="font-medium text-[#3F3330]">{service.title}</p>
            <p className="max-w-xs truncate text-xs text-[#7A6A62]">
              {service.description}
            </p>
          </TableCell>

          <TableCell>{service.category}</TableCell>

          <TableCell>${service.price || 0}</TableCell>

          <TableCell>{service.location}</TableCell>

          <TableCell>
            <Badge className={getStatusClass(status)}>{status}</Badge>
          </TableCell>

          <TableCell>{createdDate}</TableCell>
        </TableRow>
      );
    });
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
            <Store className="size-5 text-[#8B2E3F]" />
          </div>
          <h1 className="text-3xl font-bold text-[#3F3330]">My Services</h1>
          <p className="text-[#7A6A62]">
            View all the services you have added to WedPlan.
          </p>
        </div>

        <Button
          className="h-10 rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          render={<Link href="/dashboard/vendor/services/new" />}
        >
          <PlusCircle />
          Add Service
        </Button>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">Your services</CardTitle>
          <CardDescription>
            Services waiting for approval cannot be booked yet.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-[#7A6A62]">Service</TableHead>
                <TableHead className="text-[#7A6A62]">Category</TableHead>
                <TableHead className="text-[#7A6A62]">Price</TableHead>
                <TableHead className="text-[#7A6A62]">Location</TableHead>
                <TableHead className="text-[#7A6A62]">Status</TableHead>
                <TableHead className="text-[#7A6A62]">Created</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>{renderRows()}</TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorServicesTable;
