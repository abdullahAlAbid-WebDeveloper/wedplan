"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Loader2,
  Search,
  ShieldCheck,
  Store,
  Trash2,
  X,
} from "lucide-react";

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
import DeleteServiceDialog from "@/components/dashboard/shared/delete-service-dialog";
import { getServiceStatusClass } from "@/lib/format";
import { getAdminServices, updateServiceStatus } from "@/lib/services";
import { TService } from "@/types";

const AdminServicesTable = () => {
  const [services, setServices] = useState<TService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [processingId, setProcessingId] = useState("");

  // The service shown in the delete dialog.
  const [deletingService, setDeletingService] = useState<TService | null>(null);

  useEffect(() => {
    async function loadServices() {
      const result = await getAdminServices();

      if (!result.ok) {
        toast.add({
          title: "Could not load services",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsLoading(false);
        return;
      }

      setServices(result.data || []);
      setIsLoading(false);
    }

    loadServices();
  }, []);

  // Keep only the services that match the search text and selected status.
  const filteredServices = services.filter((service) => {
    const text = search.toLowerCase();

    const matchesSearch =
      (service.title || "").toLowerCase().includes(text) ||
      (service.vendorName || "").toLowerCase().includes(text);

    const serviceStatus = service.status || "pending";
    const matchesStatus =
      statusFilter === "all" || serviceStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Ask the backend to approve or reject one service.
  async function changeStatus(id: string, status: string) {
    setProcessingId(id);

    const result = await updateServiceStatus(id, status);

    if (!result.ok) {
      toast.add({
        title: "Could not update service",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setProcessingId("");
      return;
    }

    // Update the row on this page without reloading.
    setServices((oldServices) =>
      oldServices.map((service) =>
        service._id === id ? { ...service, status } : service,
      ),
    );

    toast.add({
      title: `Service ${status}`,
      description:
        status === "approved"
          ? "This service is now visible on the Browse Services page."
          : "This service will not be shown to customers.",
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
              Loading services...
            </span>
          </TableCell>
        </TableRow>
      );
    }

    if (filteredServices.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-40 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
                <Store className="size-5 text-[#8B2E3F]" />
              </div>
              <p className="font-medium text-[#3F3330]">No services found</p>
              <p className="text-sm text-[#7A6A62]">
                Try a different search or status filter.
              </p>
            </div>
          </TableCell>
        </TableRow>
      );
    }

    return filteredServices.map((service) => {
      const status = service.status || "pending";
      const isWorking = processingId === service._id;

      return (
        <TableRow key={service._id}>
          <TableCell>
            <p className="font-medium text-[#3F3330]">{service.title}</p>
            <p className="max-w-xs truncate text-xs text-[#7A6A62]">
              {service.description}
            </p>
          </TableCell>

          <TableCell className="text-[#5C4F49]">
            <p>{service.vendorName || "—"}</p>
            <p className="text-xs text-[#7A6A62]">
              {service.vendorEmail || ""}
            </p>
          </TableCell>

          <TableCell>{service.category}</TableCell>

          <TableCell>{service.location}</TableCell>

          <TableCell>
            <Badge className={getServiceStatusClass(status)}>{status}</Badge>
          </TableCell>

          <TableCell>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                disabled={isWorking || status === "approved"}
                onClick={() => changeStatus(service._id, "approved")}
                className="rounded-full bg-green-600 text-white hover:bg-green-700"
              >
                <Check />
                Approve
              </Button>

              <Button
                size="sm"
                variant="outline"
                disabled={isWorking || status === "rejected"}
                onClick={() => changeStatus(service._id, "rejected")}
                className="rounded-full border-[#EADFD3] text-[#8B2E3F]"
              >
                <X />
                Reject
              </Button>

              <Button
                size="sm"
                variant="destructive"
                disabled={isWorking}
                onClick={() => setDeletingService(service)}
                className="rounded-full"
              >
                <Trash2 />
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
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <ShieldCheck className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Service Approvals</h1>
        <p className="text-[#7A6A62]">
          Review vendor services and approve the ones customers can see.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">All services</CardTitle>
          <CardDescription>
            Search by service name or vendor and filter by status.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and status filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                className="h-10 border-[#EADFD3] bg-[#FFFBF7] pl-9"
                placeholder="Search by service name or vendor"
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
              <NativeSelectOption value="approved">Approved</NativeSelectOption>
              <NativeSelectOption value="rejected">Rejected</NativeSelectOption>
            </NativeSelect>
          </div>

          {/* Services table */}
          <div className="rounded-xl border border-[#EADFD3]">
            <Table className="[&_td]:px-3 [&_th]:px-3">
              <TableHeader>
                <TableRow className="bg-[#FFFBF7] hover:bg-[#FFFBF7]">
                  <TableHead className="text-[#7A6A62]">Service</TableHead>
                  <TableHead className="text-[#7A6A62]">Vendor</TableHead>
                  <TableHead className="text-[#7A6A62]">Category</TableHead>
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

      {/* Delete dialog (admin can delete any service) */}
      <DeleteServiceDialog
        service={deletingService}
        open={deletingService !== null}
        onOpenChange={(open) => {
          if (!open) {
            setDeletingService(null);
          }
        }}
        onDeleted={(id) => {
          setServices((oldServices) =>
            oldServices.filter((service) => service._id !== id),
          );
          setDeletingService(null);
        }}
      />
    </div>
  );
};

export default AdminServicesTable;
