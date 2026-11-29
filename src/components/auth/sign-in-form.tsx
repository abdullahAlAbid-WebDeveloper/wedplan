"use client";

import Image from "next/image";
import Link from "next/link";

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
import { signIn } from "@/lib/auth-client";
import { toast } from "../ui/toast";
import { useRouter } from "next/navigation";

const SignInForm = () => {
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    await signIn.email({
      email: "john.doe@example.com", // required, The email address of the user.
      password: "password1234", // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
      callbackURL: "https://example.com/callback", // An optional URL to redirect to after the user signs in. (optional)
    });
    toast.add({
      title: `Hello ${data.email} you loged in successfully`,
    });
    router.push("/");
    // Better Auth sign-in will be connected here later.
    console.log("Sign In submit:", data);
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
            className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          >
            Sign In
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <Separator className="flex-1 bg-[#EADFD3]" />
          <span className="text-xs text-[#7A6A62]">OR</span>
          <Separator className="flex-1 bg-[#EADFD3]" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="h-10 w-full border-[#EADFD3] text-[#3F3330] hover:bg-[#F6EDE6]"
        >
          Continue with Google
        </Button>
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
