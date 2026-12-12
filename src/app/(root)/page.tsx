import Hero from "@/components/public/home/hero";
import FeaturedServices from "@/components/public/home/featured-services";
import Categories from "@/components/public/home/categories";
import WhyChoose from "@/components/public/home/why-choose";
import HowItWorks from "@/components/public/home/how-it-works";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedServices />
      <Categories />
      <WhyChoose />
      <HowItWorks />
    </>
  );
}
