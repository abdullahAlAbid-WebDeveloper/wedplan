"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import GoogleSignInButton from "@/components/auth/google-sign-in-button";
import { signUp } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/roles";
import { uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

const roleOptions = [
  {
    value: "customer",
    label: "Customer",
    description: "Book wedding services and manage your bookings.",
  },
  {
    value: "vendor",
    label: "Vendor",
    description: "Publish your services and manage booking requests.",
  },
];

const SignUpForm = () => {
  const router = useRouter();
  const [role, setRole] = useState("customer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // The description shown under the account type options.
  const selectedRole = roleOptions.find((option) => option.value === role);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const image = formData.get("image") as File | null;

    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    // Password rules: 6+ characters, one uppercase, one lowercase.
    if (password.length < 6) {
      toast.add({
        title: "Password is too short",
        description: "Use at least 6 characters.",
        type: "error",
      });
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.add({
        title: "Password needs an uppercase letter",
        description: "Add at least one letter like A, B or C.",
        type: "error",
      });
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.add({
        title: "Password needs a lowercase letter",
        description: "Add at least one letter like a, b or c.",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload the optional profile image to ImgBB first.
      let imageUrl: string | undefined;

      if (image && image.size > 0) {
        imageUrl = await uploadImage(image);
      }

      const { data, error } = await signUp.email({
        name,
        email,
        password,
        role,
        image: imageUrl,
        callbackURL: "/",
      });

      if (error) {
        toast.add({
          title: "Sign up failed",
          description: error.message ?? "Please try again.",
          type: "error",
        });
        setIsSubmitting(false);
        return;
      }

      toast.add({
        title: `Hello ${name}, your account created successfully`,
      });

      // New customers and vendors go straight to their own dashboard.
      router.push(getDashboardPath(data?.user?.role));
      router.refresh();
    } catch (uploadError) {
      toast.add({
        title: "Image upload failed",
        description:
          uploadError instanceof Error
            ? uploadError.message
            : "Please try again.",
        type: "error",
      });
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-[#EADFD3] bg-white shadow-sm">
      <CardHeader className="items-center text-center">
        <Image
          src="/wedplan.png"
          alt="WedPlan"
          width={150}
          height={42}
          className="mb-2 h-10 w-auto object-contain"
        />
        <CardTitle className="text-2xl text-[#3F3330]">
          Create Account
        </CardTitle>
        <CardDescription className="text-[#7A6A62]">
          Join WedPlan and start your wedding journey.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#3F3330]">
              Full Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Your full name"
              required
              className="h-10 border-[#EADFD3]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#3F3330]">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="h-10 border-[#EADFD3]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#3F3330]">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
              minLength={6}
              className="h-10 border-[#EADFD3]"
            />
            <p className="text-xs text-[#7A6A62]">
              Minimum 6 characters, with one uppercase and one lowercase letter.
            </p>
          </div>

          <div className="space-y-2">
            <Label className="text-[#3F3330]">Account Type</Label>
            <RadioGroup
              value={role}
              onValueChange={(value) => setRole(value as string)}
              className="grid grid-cols-2 gap-3"
            >
              {roleOptions.map((option) => (
                <Label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[#3F3330] transition-colors",
                    role === option.value
                      ? "border-[#8B2E3F] bg-[#F6EDE6]"
                      : "border-[#EADFD3] hover:bg-[#FBF6F1]"
                  )}
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </Label>
              ))}
            </RadioGroup>
            <p className="text-xs text-[#7A6A62]">
              {selectedRole?.description}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image" className="text-[#3F3330]">
              Profile Image (Optional)
            </Label>
            <Input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              className="h-10 border-[#EADFD3] file:text-[#3F3330]"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <Separator className="flex-1 bg-[#EADFD3]" />
          <span className="text-xs text-[#7A6A62]">OR</span>
          <Separator className="flex-1 bg-[#EADFD3]" />
        </div>

        <GoogleSignInButton />
        <p className="mt-2 text-center text-xs text-[#7A6A62]">
          Google sign up creates a Customer account. Choose Vendor above and
          sign up with email if you offer wedding services.
        </p>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-[#7A6A62]">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-[#8B2E3F] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignUpForm;
