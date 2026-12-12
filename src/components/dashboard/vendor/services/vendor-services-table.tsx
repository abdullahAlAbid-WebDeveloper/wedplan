"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Pencil, PlusCircle, Store, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import DeleteServiceDialog from "@/components/dashboard/shared/delete-service-dialog";
import EditServiceDialog from "@/components/dashboard/vendor/services/edit-service-dialog";
import { formatDate, getServiceStatusClass } from "@/lib/format";
import {
  getVendorServices,
  updateServiceAvailability,
} from "@/lib/services";
import { TService } from "@/types";

const VendorServicesTable = () => {
  const [services, setServices] = useState<TService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // The service shown in the edit or delete dialog.
  const [editingService, setEditingService] = useState<TService | null>(null);
  const [deletingService, setDeletingService] = useState<TService | null>(null);

  // The service whose availability switch is loading right now.
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    async function loadServices() {
      setIsLoading(true);

      const result = await getVendorServices();

      if (!result.ok) {
        toast.add({
          title: "Could not load services",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setServices(Array.isArray(result.data) ? result.data : []);
      setIsLoading(false);
    }

    loadServices();
  }, []);

  // Show one service as available or hidden.
  async function handleAvailability(service: TService, isAvailable: boolean) {
    setUpdatingId(service._id);

    const result = await updateServiceAvailability(service._id, isAvailable);

    if (!result.ok) {
      toast.add({
        title: "Could not update availability",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setUpdatingId("");
      return;
    }

    // Update the row on this page without reloading.
    setServices((oldServices) =>
      oldServices.map((item) =>
        item._id === service._id ? { ...item, isAvailable } : item,
      ),
    );

    toast.add({
      title: isAvailable ? "Service is available" : "Service is hidden",
      description: isAvailable
        ? "Customers can book this service again."
        : "Customers cannot book this service right now.",
      type: "success",
    });

    setUpdatingId("");
  }

  // The edit dialog sends the updated service back.
  function handleSaved(updatedService: TService) {
    setServices((oldServices) =>
      oldServices.map((item) =>
        item._id === updatedService._id ? updatedService : item,
      ),
    );
    setEditingService(null);
  }

  // The delete dialog only sends the id of the removed service.
  function handleDeleted(id: string) {
    setServices((oldServices) => oldServices.filter((item) => item._id !== id));
    setDeletingService(null);
  }

  function renderRows() {
    if (isLoading) {
      return (
        <TableRow>
          <TableCell colSpan={8} className="h-32 text-center">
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
          <TableCell colSpan={8} className="h-40 text-center">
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
      const isAvailable = service.isAvailable !== false;
      const isUpdating = updatingId === service._id;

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
            <Badge className={getServiceStatusClass(status)}>{status}</Badge>
          </TableCell>

          <TableCell>
            <div className="flex items-center gap-2">
              <Switch
                checked={isAvailable}
                disabled={isUpdating}
                onCheckedChange={(checked: boolean) =>
                  handleAvailability(service, checked)
                }
              />
              <span className="text-xs text-[#7A6A62]">
                {isAvailable ? "Available" : "Hidden"}
              </span>
            </div>
          </TableCell>

          <TableCell>{formatDate(service.createdAt)}</TableCell>

          <TableCell>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                className="rounded-full border-[#EADFD3] text-[#3F3330]"
                onClick={() => setEditingService(service)}
              >
                <Pencil className="size-4" />
                Edit
              </Button>

              <Button
                size="sm"
                variant="destructive"
                className="rounded-full"
                onClick={() => setDeletingService(service)}
              >
                <Trash2 className="size-4" />
                Delete
              </Button>
            </div>
          </TableCell>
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
            View, update and manage all the services you added to WedPlan.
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
            Services waiting for approval cannot be booked yet. Switch
            availability off to hide a service from customers.
          </CardDescription>
        </CardHeader>

        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-[#7A6A62]">Service</TableHead>
                <TableHead className="text-[#7A6A62]">Category</TableHead>
                <TableHead className="text-[#7A6A62]">Price</TableHead>
                <TableHead className="text-[#7A6A62]">Location</TableHead>
                <TableHead className="text-[#7A6A62]">Status</TableHead>
                <TableHead className="text-[#7A6A62]">Availability</TableHead>
                <TableHead className="text-[#7A6A62]">Created</TableHead>
                <TableHead className="text-[#7A6A62]">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>{renderRows()}</TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit dialog */}
      <EditServiceDialog
        service={editingService}
        open={editingService !== null}
        onOpenChange={(open) => {
          if (!open) {
            setEditingService(null);
          }
        }}
        onSaved={handleSaved}
      />

      {/* Delete dialog */}
      <DeleteServiceDialog
        service={deletingService}
        open={deletingService !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingService(null);
          }
        }}
        onDeleted={handleDeleted}
      />
    </div>
  );
};

export default VendorServicesTable;
