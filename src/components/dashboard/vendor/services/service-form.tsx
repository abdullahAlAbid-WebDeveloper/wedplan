"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useSession } from "@/lib/auth-client";
import { createService } from "@/lib/services";
import { uploadImage } from "@/lib/upload";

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

const ServiceForm = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!session) {
      toast.add({
        title: "Please sign in",
        description: "You need to sign in before adding a service.",
        type: "error",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Vendors can pick one or more images.
    const imageFiles = formData
      .getAll("images")
      .filter((item) => item instanceof File && item.size > 0) as File[];

    setIsSaving(true);

    try {
      // Upload every chosen image to ImgBB first.
      const images: string[] = [];

      for (const file of imageFiles) {
        const url = await uploadImage(file);
        images.push(url);
      }

      // The vendor id, name and status are added by the server.
      const service = {
        title: String(formData.get("title") || ""),
        category: String(formData.get("category") || ""),
        price: Number(formData.get("price") || 0),
        location: String(formData.get("location") || ""),
        description: String(formData.get("description") || ""),
        image: images[0] || "",
        images,
      };

      const result = await createService(service);

      // Free vendors can publish only 3 services. Send them to the upgrade page.
      if (result.data?.code === "PREMIUM_REQUIRED") {
        toast.add({
          title: "Premium required",
          description: result.data?.message,
          type: "warning",
        });

        setIsSaving(false);
        router.push("/dashboard/vendor/premium");
        return;
      }

      if (!result.ok) {
        throw new Error(
          result.data?.message || "Could not create the service. Please try again.",
        );
      }

      toast.add({
        title: "Service submitted",
        description: "Your service is waiting for admin approval.",
        type: "success",
      });

      form.reset();
      router.push("/dashboard/vendor/services");
      router.refresh();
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
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* Page heading */}
      <div className="space-y-2">
        <div className="flex size-11 items-center justify-center rounded-full bg-[#F6EDE6]">
          <PlusCircle className="size-5 text-[#8B2E3F]" />
        </div>
        <h1 className="text-3xl font-bold text-[#3F3330]">Add a new service</h1>
        <p className="max-w-2xl text-[#7A6A62]">
          Share the details of your wedding service. It will be visible after an
          admin approves it.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">Service details</CardTitle>
          <CardDescription>
            Fill in the information below to create your service.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-[#3F3330]">
                Service Title
              </Label>
              <Input
                id="title"
                name="title"
                placeholder="Wedding Photography Package"
                required
                className="h-10 border-[#EADFD3]"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category" className="text-[#3F3330]">
                  Category
                </Label>
                <NativeSelect
                  id="category"
                  name="category"
                  required
                  className="w-full"
                >
                  <NativeSelectOption value="">
                    Select a category
                  </NativeSelectOption>
                  {categories.map((category) => (
                    <NativeSelectOption key={category} value={category}>
                      {category}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price" className="text-[#3F3330]">
                  Price
                </Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="500"
                  required
                  className="h-10 border-[#EADFD3]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-[#3F3330]">
                Location
              </Label>
              <Input
                id="location"
                name="location"
                placeholder="Dhaka, Bangladesh"
                required
                className="h-10 border-[#EADFD3]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-[#3F3330]">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Tell customers what is included in this service..."
                required
                className="min-h-28 border-[#EADFD3]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="images" className="text-[#3F3330]">
                Service Images <span className="text-[#7A6A62]">(optional)</span>
              </Label>
              <Input
                id="images"
                name="images"
                type="file"
                accept="image/*"
                multiple
                className="h-10 border-[#EADFD3] file:text-[#3F3330]"
              />
              <p className="text-xs text-[#7A6A62]">
                You can choose more than one image. They are uploaded to ImgBB,
                maximum 2MB each. The first image is used as the cover.
              </p>
            </div>

            <Button
              type="submit"
              disabled={isSaving}
              className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
            >
              <PlusCircle />
              {isSaving ? "Saving..." : "Create Service"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServiceForm;
