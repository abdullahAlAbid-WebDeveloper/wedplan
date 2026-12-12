"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { deleteService } from "@/lib/services";
import { TService } from "@/types";

type TDeleteServiceDialogProps = {
  service: TService | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: (id: string) => void;
};

const DeleteServiceDialog = ({
  service,
  open,
  onOpenChange,
  onDeleted,
}: TDeleteServiceDialogProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!service) {
      return;
    }

    setIsDeleting(true);

    const result = await deleteService(service._id);

    if (!result.ok) {
      toast.add({
        title: "Could not delete service",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setIsDeleting(false);
      return;
    }

    toast.add({
      title: "Service deleted",
      description: "This service has been removed from WedPlan.",
      type: "success",
    });

    onDeleted(service._id);
    onOpenChange(false);
    setIsDeleting(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-[#3F3330]">Delete this service?</DialogTitle>
          <DialogDescription>
            {service
              ? `"${service.title}" will be removed permanently. Customers will no longer see it.`
              : "This service will be removed permanently."}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            className="border-[#EADFD3]"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            Keep Service
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Trash2 className="size-4" />
            )}
            {isDeleting ? "Deleting..." : "Delete Service"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteServiceDialog;
