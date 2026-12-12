"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Check,
  CreditCard,
  Crown,
  Loader2,
  ShieldCheck,
  Sparkles,
  Tag,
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
import { createCustomerCheckoutSession } from "@/lib/payments";
import { getMyProfile } from "@/lib/users";

const benefits = [
  {
    icon: Tag,
    title: "Member Discounts",
    description: "Get special offers and discounts from premium vendors.",
  },
  {
    icon: CalendarCheck,
    title: "More Bookings",
    description: "Free customers can send 3 booking requests. Premium has no limit.",
  },
];

const plans = [
  {
    key: "monthly",
    name: "Monthly",
    price: "$9",
    period: "per month",
    features: [
      "Unlimited booking requests",
      "Member-only discounts",
      "Priority support",
    ],
  },
  {
    key: "yearly",
    name: "Yearly",
    price: "$90",
    period: "per year",
    features: [
      "Everything in Monthly",
      "Save 3 months of payment",
      "Early access to new vendors",
    ],
  },
];

const CustomerPremium = () => {
  // Which plan button is loading right now.
  const [loadingPlan, setLoadingPlan] = useState("");

  // The customer's real plan, loaded from the server.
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
  async function handleChoosePlan(plan: string) {
    setLoadingPlan(plan);

    const result = await createCustomerCheckoutSession(plan);

    const url = result.data?.url;

    if (!url) {
      toast.add({
        title: "Could not start payment",
        description: result.data?.message || "Please try again.",
        type: "error",
      });
      setLoadingPlan("");
      return;
    }

    window.location.assign(url);
  }

  const isPremium = planName === "Premium Plan";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      {/* Page heading */}
      <div className="space-y-2">
        <Badge className="bg-[#F6EDE6] text-[#8B2E3F] hover:bg-[#F6EDE6]">
          <Sparkles className="size-3.5" />
          Customer Premium
        </Badge>
        <h1 className="text-3xl font-bold text-[#3F3330]">
          Plan your wedding with ease
        </h1>
        <p className="max-w-2xl text-[#7A6A62]">
          Become a premium member to send unlimited booking requests and get
          member discounts.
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
            ? `You can send unlimited booking requests. Your premium plan is valid until ${expiresAt || "the end of the billing period"}.`
            : "Free customers can send up to 3 booking requests. Upgrade to premium to send unlimited booking requests."}
        </CardContent>
      </Card>

      {/* Benefits */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#3F3330]">
          What you get with Premium
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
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

      {/* Pricing */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#3F3330]">
          Choose your plan
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan) => {
            const isYearly = plan.key === "yearly";
            const isThisPlanLoading = loadingPlan === plan.key;

            return (
              <Card
                key={plan.key}
                className={
                  isYearly ? "border-[#8B2E3F] shadow-md" : "border-[#EADFD3]"
                }
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#3F3330]">
                      {plan.name}
                    </CardTitle>
                    {isYearly ? (
                      <Badge className="bg-[#8B2E3F] text-white">
                        Best Value
                      </Badge>
                    ) : null}
                  </div>
                  <div className="flex items-end gap-2 pt-2">
                    <span className="text-4xl font-bold text-[#3F3330]">
                      {plan.price}
                    </span>
                    <span className="pb-1 text-sm text-[#7A6A62]">
                      {plan.period}
                    </span>
                  </div>
                </CardHeader>

                <CardContent>
                  <Separator className="mb-4 bg-[#EADFD3]" />
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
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
                    className={
                      isYearly
                        ? "h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                        : "h-10 w-full rounded-full"
                    }
                    variant={isYearly ? "default" : "outline"}
                    onClick={() => handleChoosePlan(plan.key)}
                    disabled={loadingPlan !== ""}
                  >
                    {isThisPlanLoading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <CreditCard className="size-4" />
                    )}
                    {isThisPlanLoading
                      ? "Redirecting to Stripe..."
                      : `Choose ${plan.name}`}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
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

export default CustomerPremium;
