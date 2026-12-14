"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import GoogleSignInButton from "@/components/auth/google-sign-in-button";
import { signIn } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/roles";

const SignInForm = () => {
  const router = useRouter();
  const [isSigningIn, setIsSigningIn] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    setIsSigningIn(true);

    const { data, error } = await signIn.email({
      email,
      password,
      rememberMe: true,
    });

    if (error) {
      toast.add({
        title: "Sign in failed",
        description: error.message ?? "Please check your email and password.",
        type: "error",
      });
      setIsSigningIn(false);
      return;
    }

    toast.add({
      title: `Hello ${email}, you logged in successfully`,
    });

    // Admins, vendors and customers each land on their own dashboard.
    router.push(getDashboardPath(data?.user?.role));
    router.refresh();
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
        <CardTitle className="text-2xl text-[#3F3330]">Welcome Back</CardTitle>
        <CardDescription className="text-[#7A6A62]">
          Sign in to continue planning your big day.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="Enter your password"
              required
              minLength={6}
              className="h-10 border-[#EADFD3]"
            />
          </div>

          <Button
            type="submit"
            disabled={isSigningIn}
            className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          >
            {isSigningIn ? (
              <Loader2 className="size-4 animate-spin" />
            ) : null}
            {isSigningIn ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <Separator className="flex-1 bg-[#EADFD3]" />
          <span className="text-xs text-[#7A6A62]">OR</span>
          <Separator className="flex-1 bg-[#EADFD3]" />
        </div>

        <GoogleSignInButton />
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-[#7A6A62]">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-[#8B2E3F] hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignInForm;
