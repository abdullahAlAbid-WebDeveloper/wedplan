"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-[#F6EDE6]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2">
        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <Badge className="bg-white text-[#8B2E3F] hover:bg-white">
            <Sparkles className="size-3.5" />
            Plan your perfect wedding day
          </Badge>

          <h1 className="text-4xl leading-tight font-bold text-[#3F3330] sm:text-5xl">
            Every detail of your wedding,
            <span className="block text-[#8B2E3F]">planned with love.</span>
          </h1>

          <p className="max-w-xl text-base text-[#7A6A62]">
            Discover photographers, venues, decorators, caterers and more from
            trusted vendors. Compare, connect and book everything you need for
            your big day in one place.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              className="h-11 rounded-full bg-[#8B2E3F] px-6 text-white hover:bg-[#742535]"
              render={<Link href="/services" />}
            >
              Explore Wedding Services
              <ArrowRight />
            </Button>
          </div>
        </motion.div>

        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div
            className="h-72 w-full rounded-3xl bg-cover bg-center shadow-lg sm:h-96"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80)",
            }}
          />

          {/* Small floating card */}
          <div className="absolute -bottom-5 left-4 rounded-2xl border border-[#EADFD3] bg-white px-5 py-3 shadow-md sm:left-8">
            <p className="text-lg font-semibold text-[#8B2E3F]">500+</p>
            <p className="text-xs text-[#7A6A62]">Happy couples</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
