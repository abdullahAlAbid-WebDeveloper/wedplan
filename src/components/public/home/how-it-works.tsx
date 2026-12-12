import FadeIn from "@/components/public/home/fade-in";

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up as a customer to start planning, or as a vendor to offer your services.",
  },
  {
    number: "02",
    title: "Explore and compare",
    description:
      "Browse wedding services, filter by category and location, and compare prices.",
  },
  {
    number: "03",
    title: "Send a booking request",
    description:
      "Share your event date, location and message, then track the vendor's response.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#F6EDE6]">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn className="mb-10 space-y-2 text-center">
          <h2 className="text-3xl font-bold text-[#3F3330]">
            How WedPlan Works
          </h2>
          <p className="text-[#7A6A62]">
            Three simple steps from browsing to booking your dream day.
          </p>
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-[#EADFD3] bg-white p-6">
                <span className="text-3xl font-bold text-[#8B2E3F]">
                  {step.number}
                </span>
                <h3 className="mt-3 mb-2 font-semibold text-[#3F3330]">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-[#7A6A62]">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
