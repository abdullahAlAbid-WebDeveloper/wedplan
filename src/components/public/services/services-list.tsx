"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Loader2,
  PlusCircle,
  Search,
  Sparkles,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { toast } from "@/components/ui/toast";
import ServiceCard from "@/components/public/services/service-card";
import { useSession } from "@/lib/auth-client";
import { getPublicServices } from "@/lib/services";
import { TService } from "@/types";

const ServicesListContent = () => {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [services, setServices] = useState<TService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Only visitors and vendors can add a service. Customers and admins cannot.
  const canAddService =
    !isPending && (!session?.user || session.user.role === "vendor");

  // Read the current filter values from the URL params.
  // Example: /services?search=photo&category=Photography&location=Dhaka&sort=low
  const [searchText, setSearchText] = useState(
    searchParams.get("search") ?? "",
  );
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") ?? "");

  // Whenever a filter changes, write the new values back into the URL params.
  // This keeps the page shareable and lets links like /services?category=Photography work.
  useEffect(() => {
    const params = new URLSearchParams();

    if (searchText.trim() !== "") {
      params.set("search", searchText);
    }

    if (category !== "") {
      params.set("category", category);
    }

    if (location.trim() !== "") {
      params.set("location", location);
    }

    if (sortBy !== "") {
      params.set("sort", sortBy);
    }

    const query = params.toString();
    router.replace(query === "" ? pathname : `${pathname}?${query}`, {
      scroll: false,
    });
  }, [searchText, category, location, sortBy, pathname, router]);

  // Apply the search, category, location and price sorting.
  const visibleServices = services
    .filter((service) => {
      const name = (service.title || "").toLowerCase();
      const serviceLocation = (service.location || "").toLowerCase();

      const matchesSearch = name.includes(searchText.toLowerCase().trim());
      const matchesCategory = category === "" || service.category === category;
      const matchesLocation = serviceLocation.includes(
        location.toLowerCase().trim(),
      );

      return matchesSearch && matchesCategory && matchesLocation;
    })
    .sort((a, b) => {
      if (sortBy === "low") {
        return a.price - b.price;
      }

      if (sortBy === "high") {
        return b.price - a.price;
      }

      return 0;
    });

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getPublicServices();
        setServices(data);
      } catch {
        toast.add({
          title: "Could not load services",
          description: "Make sure the backend server is running.",
          type: "error",
        });
      }

      setIsLoading(false);
    }

    loadServices();
  }, []);

  return (
    <main className="bg-[#FFFBF7]">
      {/* Page heading */}
      <section className="bg-[#F6EDE6]">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-4">
              <Badge className="bg-white text-[#8B2E3F] hover:bg-white">
                <Sparkles className="size-3.5" />
                Wedding Services
              </Badge>

              <h1 className="max-w-3xl text-4xl font-bold text-[#3F3330] sm:text-5xl">
                Find trusted vendors for your big day
              </h1>

              <p className="max-w-2xl text-[#7A6A62]">
                Browse photographers, venues, caterers, decorators and more.
                Choose the perfect team for your wedding.
              </p>
            </div>

            {canAddService ? (
              <Button
                className="h-10 rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                render={<Link href="/dashboard/vendor/services/new" />}
              >
                <PlusCircle />
                Add Your Service
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        {/* Search and filter design */}
        <div className="mb-6 rounded-xl border border-[#EADFD3] bg-white p-4">
          <div className="grid gap-3 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A6A62]" />
              <Input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search services by name..."
                className="h-9 border-[#EADFD3] pl-9"
              />
            </div>

            <NativeSelect
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full"
            >
              <NativeSelectOption value="">All Categories</NativeSelectOption>
              <NativeSelectOption value="Photography">
                Photography & Videography
              </NativeSelectOption>
              <NativeSelectOption value="Venue">
                Wedding Venues
              </NativeSelectOption>
              <NativeSelectOption value="Decoration">
                Decoration & Florist
              </NativeSelectOption>
              <NativeSelectOption value="Catering">
                Catering Services
              </NativeSelectOption>
              <NativeSelectOption value="Makeup">
                Makeup & Styling
              </NativeSelectOption>
              <NativeSelectOption value="Music">
                Wedding Music
              </NativeSelectOption>
              <NativeSelectOption value="Fashion">
                Wedding Fashion
              </NativeSelectOption>
              <NativeSelectOption value="Other">
                Other Services
              </NativeSelectOption>
            </NativeSelect>

            <Input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Location"
              className="h-9 border-[#EADFD3]"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#7A6A62]">
              Use search, category, location and price sorting to find a
              service.
            </p>

            <NativeSelect
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="w-full sm:w-52"
            >
              <NativeSelectOption value="">Sort by Price</NativeSelectOption>
              <NativeSelectOption value="low">
                Price: Low to High
              </NativeSelectOption>
              <NativeSelectOption value="high">
                Price: High to Low
              </NativeSelectOption>
            </NativeSelect>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-[#3F3330]">
              Available Services
            </h2>
            <p className="text-sm text-[#7A6A62]">
              Explore services from our wedding vendors.
            </p>
          </div>

          {!isLoading && visibleServices.length > 0 && (
            <p className="text-sm text-[#7A6A62]">
              {visibleServices.length} services found
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-[#7A6A62]">
            <Loader2 className="size-5 animate-spin" />
            Loading services...
          </div>
        ) : visibleServices.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-[#EADFD3] bg-white py-20 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#F6EDE6]">
              <Store className="size-5 text-[#8B2E3F]" />
            </div>
            <p className="font-medium text-[#3F3330]">
              {services.length === 0
                ? "No services available yet"
                : "No services found"}
            </p>
            <p className="text-sm text-[#7A6A62]">
              {services.length === 0
                ? canAddService
                  ? "Add your service and be the first vendor on WedPlan."
                  : "Approved vendor services will appear here soon."
                : "Try a different search, category or location."}
            </p>
            {services.length === 0 && canAddService ? (
              <Button
                className="rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                render={<Link href="/dashboard/vendor/services/new" />}
              >
                <PlusCircle />
                Add Your Service
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                isSignedIn={Boolean(session?.user)}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

// Reading the URL params with useSearchParams needs a Suspense boundary,
// so we wrap the services list one time here and both pages can reuse it.
const ServicesList = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center gap-2 py-20 text-[#7A6A62]">
          <Loader2 className="size-5 animate-spin" />
          Loading services...
        </div>
      }
    >
      <ServicesListContent />
    </Suspense>
  );
};

export default ServicesList;
