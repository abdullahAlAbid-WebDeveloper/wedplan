"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, User } from "lucide-react";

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
import { toast } from "@/components/ui/toast";
import { apiRequest } from "@/lib/api";
import { uploadImage } from "@/lib/upload";

const ProfileSettings = () => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("customer");
  const [businessName, setBusinessName] = useState("");
  const [plan, setPlan] = useState("free");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const isVendor = role === "vendor";

  // Load the logged in user's profile from the server.
  useEffect(() => {
    async function loadProfile() {
      const result = await apiRequest("/users/me");

      if (result.ok) {
        setName(result.data?.name || "");
        setImage(result.data?.image || "");
        setEmail(result.data?.email || "");
        setRole(result.data?.role || "customer");
        setBusinessName(result.data?.businessName || "");
        setPlan(result.data?.subscriptionPlan || "free");
      } else {
        toast.add({
          title: "Could not load profile",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
      }

      setIsLoading(false);
    }

    loadProfile();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("image") as File | null;

    setIsSaving(true);

    try {
      // Upload the new profile image to ImgBB first.
      let imageUrl = image;

      if (file && file.size > 0) {
        imageUrl = await uploadImage(file);
      }

      // Vendors can also change their business name.
      // The server only saves businessName for vendors.
      const body: Record<string, string> = { name, image: imageUrl };

      if (isVendor) {
        body.businessName = businessName;
      }

      const result = await apiRequest("/users/me", {
        method: "PATCH",
        body: JSON.stringify(body),
      });

      if (!result.ok) {
        toast.add({
          title: "Could not save profile",
          description: result.data?.message || "Please try again.",
          type: "error",
        });
        setIsSaving(false);
        return;
      }

      setImage(imageUrl);
      form.reset();
      toast.add({
        title: "Profile updated",
        description: "Your changes have been saved.",
        type: "success",
      });
    } catch (uploadError) {
      toast.add({
        title: "Image upload failed",
        description:
          uploadError instanceof Error
            ? uploadError.message
            : "Please try again.",
        type: "error",
      });
    }

    setIsSaving(false);
  }

  if (isLoading) {
    return (
      <div className="mx-auto flex items-center gap-2 py-16 text-[#7A6A62]">
        <Loader2 className="size-5 animate-spin" />
        Loading profile...
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-[#3F3330]">Profile Settings</h1>
        <p className="text-[#7A6A62]">
          Update your name, profile image and business information.
        </p>
      </div>

      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">Your information</CardTitle>
          <CardDescription>
            Your role and subscription plan cannot be changed from here.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Current image */}
            <div className="flex items-center gap-4">
              {image ? (
                <div
                  className="size-16 shrink-0 rounded-full border border-[#EADFD3] bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
              ) : (
                <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#F6EDE6]">
                  <User className="size-6 text-[#8B2E3F]" />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="image" className="text-[#3F3330]">
                  Profile Image
                </Label>
                <Input
                  id="image"
                  name="image"
                  type="file"
                  accept="image/*"
                  className="h-10 border-[#EADFD3] file:text-[#3F3330]"
                />
                <p className="text-xs text-[#7A6A62]">
                  Uploaded to ImgBB. Maximum size 2MB.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#3F3330]">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="h-10 border-[#EADFD3]"
              />
            </div>

            {isVendor ? (
              <div className="space-y-2">
                <Label htmlFor="businessName" className="text-[#3F3330]">
                  Business Name
                </Label>
                <Input
                  id="businessName"
                  name="businessName"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  className="h-10 border-[#EADFD3]"
                />
              </div>
            ) : null}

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
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* These values are read only. The server also never updates them here. */}
      <Card className="border-[#EADFD3]">
        <CardHeader>
          <CardTitle className="text-[#3F3330]">Account details</CardTitle>
          <CardDescription>
            These details cannot be changed from your profile.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F6EDE6] px-4 py-3">
            <span className="text-sm text-[#7A6A62]">Email</span>
            <span className="truncate text-sm font-medium text-[#3F3330]">
              {email}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F6EDE6] px-4 py-3">
            <span className="text-sm text-[#7A6A62]">Account role</span>
            <span className="text-sm font-medium capitalize text-[#3F3330]">
              {role}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F6EDE6] px-4 py-3">
            <span className="text-sm text-[#7A6A62]">Subscription plan</span>
            <span className="text-sm font-medium capitalize text-[#3F3330]">
              {plan}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileSettings;
