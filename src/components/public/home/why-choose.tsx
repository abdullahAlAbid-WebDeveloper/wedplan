import { BadgeCheck, CalendarCheck, HeartHandshake, Wallet } from "lucide-react";

import FadeIn from "@/components/public/home/fade-in";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Verified Vendors",
    description:
      "Every service is reviewed and approved before it appears on WedPlan.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description:
      "Send a booking request in seconds and manage every response in one place.",
  },
  {
    icon: Wallet,
    title: "Clear Pricing",
    description:
      "See service prices upfront so you can plan your wedding budget with confidence.",
  },
  {
    icon: HeartHandshake,
    title: "Made for Weddings",
    description:
      "Built around real wedding needs, from photography to catering and decor.",
  },
];

const WhyChoose = () => {
  return (
    <section className="bg-[#FFFBF7]">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn className="mb-10 space-y-2 text-center">
          <h2 className="text-3xl font-bold text-[#3F3330]">
            Why Choose WedPlan?
          </h2>
          <p className="text-[#7A6A62]">
            A simple, trusted way to find the right people for your celebration.
          </p>
        </FadeIn>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <FadeIn key={reason.title} delay={index * 0.05}>
                <div className="h-full rounded-2xl border border-[#EADFD3] bg-white p-6">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#F6EDE6] text-[#8B2E3F]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mb-2 font-semibold text-[#3F3330]">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-6 text-[#7A6A62]">
                    {reason.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
