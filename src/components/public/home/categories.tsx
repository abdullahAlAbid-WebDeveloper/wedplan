import Link from "next/link";
import {
  Building2,
  Camera,
  Flower2,
  Shirt,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

import FadeIn from "@/components/public/home/fade-in";

const categories = [
  {
    title: "Photography & Videography",
    category: "Photography",
    icon: Camera,
  },
  { title: "Wedding Venues", category: "Venue", icon: Building2 },
  { title: "Decoration & Florist", category: "Decoration", icon: Flower2 },
  { title: "Catering Services", category: "Catering", icon: UtensilsCrossed },
  { title: "Makeup & Styling", category: "Makeup", icon: Sparkles },
  { title: "Wedding Fashion", category: "Fashion", icon: Shirt },
];

const Categories = () => {
  return (
    <section className="bg-[#F6EDE6]">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <FadeIn className="mb-10 space-y-2 text-center">
          <h2 className="text-3xl font-bold text-[#3F3330]">
            Wedding Service Categories
          </h2>
          <p className="text-[#7A6A62]">
            Pick a category and explore the vendors waiting for your big day.
          </p>
        </FadeIn>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeIn key={item.category} delay={index * 0.05}>
                <Link
                  href={`/services?category=${item.category}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#EADFD3] bg-white p-5 transition-colors hover:border-[#8B2E3F]"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#F6EDE6] text-[#8B2E3F] transition-colors group-hover:bg-[#8B2E3F] group-hover:text-white">
                    <Icon className="size-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#3F3330]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#7A6A62]">
                      Explore {item.title.toLowerCase()}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
