"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";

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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { updateService } from "@/lib/services";
import { uploadImage } from "@/lib/upload";
import { TService } from "@/types";

const categories = [
  "Photography",
  "Venue",
  "Catering",
  "Decoration",
  "Music",
  "Makeup",
  "Fashion",
  "Other",
];

type TEditServiceDialogProps = {
  service: TService | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: (service: TService) => void;
};

const EditServiceDialog = ({
  service,
  open,
  onOpenChange,
  onSaved,
}: TEditServiceDialogProps) => {
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!service) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const imageFiles = formData
      .getAll("images")
      .filter((item) => item instanceof File && item.size > 0) as File[];

    setIsSaving(true);

    try {
      // Keep the old images unless the vendor picks new ones.
      let images =
        Array.isArray(service.images) && service.images.length > 0
          ? service.images
          : service.image
            ? [service.image]
            : [];

      if (imageFiles.length > 0) {
        const uploadedImages: string[] = [];

        for (const file of imageFiles) {
          const url = await uploadImage(file);
          uploadedImages.push(url);
        }

        images = uploadedImages;
      }

      const result = await updateService(service._id, {
        title: String(formData.get("title") || ""),
        category: String(formData.get("category") || ""),
        price: Number(formData.get("price") || 0),
        location: String(formData.get("location") || ""),
        description: String(formData.get("description") || ""),
        image: images[0] || "",
        images,
      });

      if (!result.ok) {
        throw new Error(
          result.data?.message || "Could not update the service.",
        );
      }

      toast.add({
        title: "Service updated",
        description: "Your changes have been saved.",
        type: "success",
      });

      if (result.data?.service) {
        onSaved(result.data.service as TService);
      }

      onOpenChange(false);
    } catch (error) {
      toast.add({
        title: "Something went wrong",
        description:
          error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    }

    setIsSaving(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-[#EADFD3] bg-[#FFFBF7] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-[#3F3330]">Edit service</DialogTitle>
          <DialogDescription>
            Update the details of this service. Admin approval status stays the
            same.
          </DialogDescription>
        </DialogHeader>

        {service ? (
          <form
            key={service._id}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="edit-title" className="text-[#3F3330]">
                Service Title
              </Label>
              <Input
                id="edit-title"
                name="title"
                defaultValue={service.title}
                required
                className="h-10 border-[#EADFD3] bg-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-category" className="text-[#3F3330]">
                  Category
                </Label>
                <NativeSelect
                  id="edit-category"
                  name="category"
                  defaultValue={service.category}
                  required
                  className="w-full"
                >
                  {categories.map((category) => (
                    <NativeSelectOption key={category} value={category}>
                      {category}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-price" className="text-[#3F3330]">
                  Price
                </Label>
                <Input
                  id="edit-price"
                  name="price"
                  type="number"
                  min="1"
                  step="0.01"
                  defaultValue={service.price}
                  required
                  className="h-10 border-[#EADFD3] bg-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-location" className="text-[#3F3330]">
                Location
              </Label>
              <Input
                id="edit-location"
                name="location"
                defaultValue={service.location}
                required
                className="h-10 border-[#EADFD3] bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description" className="text-[#3F3330]">
                Description
              </Label>
              <Textarea
                id="edit-description"
                name="description"
                defaultValue={service.description}
                required
                className="min-h-24 border-[#EADFD3] bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-images" className="text-[#3F3330]">
                Service Images{" "}
                <span className="text-[#7A6A62]">
                  (choose new ones, or leave empty to keep them)
                </span>
              </Label>

              {service.image ? (
                <div
                  className="h-24 w-40 rounded-lg border border-[#EADFD3] bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              ) : null}

              <Input
                id="edit-images"
                name="images"
                type="file"
                accept="image/*"
                multiple
                className="h-10 border-[#EADFD3] bg-white file:text-[#3F3330]"
              />
            </div>

            <Button
              type="submit"
              disabled={isSaving}
              className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
            >
              {isSaving ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {isSaving ? "Saving changes..." : "Save Changes"}
            </Button>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

export default EditServiceDialog;
