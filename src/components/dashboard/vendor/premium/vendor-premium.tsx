"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Check,
  CreditCard,
  Crown,
  Loader2,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/toast";
import { createVendorCheckoutSession } from "@/lib/payments";
import { getMyProfile } from "@/lib/users";

const benefits = [
  {
    icon: Rocket,
    title: "Unlimited Services",
    description: "Free vendors can publish 3 active services. Premium has no limit.",
  },
  {
    icon: BadgeCheck,
    title: "Premium Badge",
    description: "A trusted badge on your profile and service cards.",
  },
  {
    icon: Crown,
    title: "More Visibility",
    description: "Get more views and booking requests from real couples.",
  },
];

const features = [
  "Unlimited active services",
  "Premium vendor badge",
  "More booking requests",
  "Priority support",
];

const VendorPremium = () => {
  // True while we send the vendor to Stripe.
  const [isRedirecting, setIsRedirecting] = useState(false);

  // The vendor's real plan, loaded from the server.
  const [planName, setPlanName] = useState("Free Plan");
  const [expiresAt, setExpiresAt] = useState("");

  // Load the current plan when the page opens.
  useEffect(() => {
    async function loadPlan() {
      const result = await getMyProfile();

      if (result.ok && result.data?.subscriptionPlan === "premium") {
        setPlanName("Premium Plan");

        if (result.data?.subscriptionExpiresAt) {
          const date = new Date(result.data.subscriptionExpiresAt);
          setExpiresAt(date.toLocaleDateString());
        }
      }
    }

    loadPlan();
  }, []);

  // Ask the backend for a Stripe Checkout link, then go there.
  async function handleUpgrade() {
    setIsRedirecting(true);

    const result = await createVendorCheckoutSession();

    const url = result.data?.url;

    if (!url) {
      toast.add({
        title: "Could not start payment",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setIsRedirecting(false);
      return;
    }

    window.location.assign(url);
  }

  const isPremium = planName === "Premium Plan";

  // The button text and state are easier to read as plain variables.
  let buttonText = "Upgrade to Premium";

  if (isPremium) {
    buttonText = "Already Premium";
  } else if (isRedirecting) {
    buttonText = "Redirecting to Stripe...";
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      {/* Page heading */}
      <div className="space-y-2">
        <Badge className="bg-[#F6EDE6] text-[#8B2E3F] hover:bg-[#F6EDE6]">
          <Sparkles className="size-3.5" />
          Vendor Premium
        </Badge>
        <h1 className="text-3xl font-bold text-[#3F3330]">
          Grow your wedding business
        </h1>
        <p className="max-w-2xl text-[#7A6A62]">
          Upgrade to premium and publish unlimited services for more couples.
        </p>
      </div>

      {/* Current plan */}
      <Card className="border-[#EADFD3] bg-[#F6EDE6]">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardDescription>Your current plan</CardDescription>
              <CardTitle className="flex items-center gap-2 text-2xl text-[#3F3330]">
                {planName}
                <Badge variant="secondary">Active</Badge>
              </CardTitle>
            </div>
            <Crown className="size-10 text-[#C9A24B]" />
          </div>
        </CardHeader>
        <CardContent className="text-sm text-[#7A6A62]">
          {isPremium
            ? `You can publish unlimited services. Your premium plan is valid until ${expiresAt || "the end of the billing period"}.`
            : "Free vendors can publish up to 3 active services. Upgrade to premium for unlimited services and a premium badge."}
        </CardContent>
      </Card>

      {/* Benefits */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#3F3330]">
          What you get with Premium
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <Card key={benefit.title} className="border-[#EADFD3]">
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#F6EDE6]">
                    <Icon className="size-5 text-[#8B2E3F]" />
                  </div>
                  <CardTitle className="text-base text-[#3F3330]">
                    {benefit.title}
                  </CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Price */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#3F3330]">
          Premium plan
        </h2>

        <Card className="mx-auto max-w-md border-[#8B2E3F] shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-[#3F3330]">Premium</CardTitle>
              <Badge className="bg-[#8B2E3F] text-white">Best Value</Badge>
            </div>
            <CardDescription>
              One payment, premium for one full year.
            </CardDescription>
            <div className="flex items-end gap-2 pt-2">
              <span className="text-4xl font-bold text-[#3F3330]">$19</span>
              <span className="pb-1 text-sm text-[#7A6A62]">per year</span>
            </div>
          </CardHeader>

          <CardContent>
            <Separator className="mb-4 bg-[#EADFD3]" />
            <ul className="space-y-3">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-[#5C4F49]"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[#8B2E3F]" />
                  {feature}
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter>
            <Button
              className="h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
              onClick={handleUpgrade}
              disabled={isRedirecting || isPremium}
            >
              {isRedirecting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <CreditCard className="size-4" />
              )}
              {buttonText}
            </Button>
          </CardFooter>
        </Card>
      </section>

      {/* Payment note */}
      <div className="flex items-center justify-center gap-2 text-sm text-[#7A6A62]">
        <ShieldCheck className="size-4 text-[#8B2E3F]" />
        Secure payment with Stripe. Premium activates after payment is
        confirmed.
      </div>
    </div>
  );
};

export default VendorPremium;
