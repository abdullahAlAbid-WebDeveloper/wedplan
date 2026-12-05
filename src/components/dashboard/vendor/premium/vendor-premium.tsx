import {
  BarChart3,
  BadgeCheck,
  Check,
  CreditCard,
  Crown,
  Headphones,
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

const benefits = [
  {
    icon: Rocket,
    title: "Featured Listing",
    description: "Your services appear at the top of the customer's search.",
  },
  {
    icon: BarChart3,
    title: "More Visibility",
    description: "Get more views and booking requests from real couples.",
  },
  {
    icon: BadgeCheck,
    title: "Premium Badge",
    description: "A trusted badge on your profile and service cards.",
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "Our team replies to you before anyone else.",
  },
];

const plans = [
  {
    name: "Monthly",
    price: "$19",
    period: "per month",
    description: "Perfect for trying out premium features.",
    features: [
      "Featured service listing",
      "Premium vendor badge",
      "Unlimited bookings",
      "Priority support",
    ],
    highlighted: false,
  },
  {
    name: "Yearly",
    price: "$190",
    period: "per year",
    description: "Save 2 months compared to the monthly plan.",
    features: [
      "Everything in Monthly",
      "Top placement on the home page",
      "Advanced profile analytics",
      "Priority support",
    ],
    highlighted: true,
  },
];

const VendorPremium = () => {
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
          Upgrade to premium and put your services in front of more couples
          planning their big day.
        </p>
      </div>

      {/* Current plan */}
      <Card className="border-[#EADFD3] bg-[#F6EDE6]">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardDescription>Your current plan</CardDescription>
              <CardTitle className="flex items-center gap-2 text-2xl text-[#3F3330]">
                Free Plan
                <Badge variant="secondary">Active</Badge>
              </CardTitle>
            </div>
            <Crown className="size-10 text-[#C9A24B]" />
          </div>
        </CardHeader>
        <CardContent className="text-sm text-[#7A6A62]">
          You can add services and receive bookings. Upgrade to premium to get
          featured and reach more customers.
        </CardContent>
      </Card>

      {/* Benefits */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[#3F3330]">
          What you get with Premium
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlighted
                  ? "border-[#8B2E3F] shadow-md"
                  : "border-[#EADFD3]"
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-[#3F3330]">{plan.name}</CardTitle>
                  {plan.highlighted && (
                    <Badge className="bg-[#8B2E3F] text-white">
                      Best Value
                    </Badge>
                  )}
                </div>
                <CardDescription>{plan.description}</CardDescription>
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
                    plan.highlighted
                      ? "h-10 w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                      : "h-10 w-full rounded-full"
                  }
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  <CreditCard className="size-4" />
                  Choose {plan.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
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

export default VendorPremium;
