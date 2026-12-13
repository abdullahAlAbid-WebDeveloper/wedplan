import Link from "next/link";
import { ArrowRight, Crown, MapPin, Store, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TService } from "@/types";

type ServiceCardProps = {
  service: TService;
  isSignedIn: boolean;
};

const ServiceCard = ({ service, isSignedIn }: ServiceCardProps) => {
  return (
    <Card className="overflow-hidden border-[#EADFD3]">
      {service.image ? (
        <div
          className="h-48 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${service.image})` }}
        />
      ) : (
        <div className="flex h-48 w-full items-center justify-center bg-[#F6EDE6]">
          <Store className="size-12 text-[#8B2E3F]" />
        </div>
      )}

      <CardHeader className="space-y-3">
        <Badge className="w-fit bg-[#F6EDE6] text-[#8B2E3F] hover:bg-[#F6EDE6]">
          {service.category}
        </Badge>
        <CardTitle className="text-xl text-[#3F3330]">
          {service.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="line-clamp-2 text-sm text-[#7A6A62]">
          {service.description}
        </p>

        <div className="flex items-center gap-2 text-sm text-[#5C4F49]">
          <MapPin className="size-4 text-[#8B2E3F]" />
          {service.location}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-[#5C4F49]">
          <UserRound className="size-4 text-[#8B2E3F]" />
          {service.vendorName || "WedPlan Vendor"}

          {service.vendorIsPremium ? (
            <Badge className="gap-1 bg-[#C9A24B] text-white hover:bg-[#C9A24B]">
              <Crown className="size-3" />
              Premium
            </Badge>
          ) : null}
        </div>

        <p className="text-lg font-semibold text-[#8B2E3F]">
          ${service.price}
        </p>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
          render={
            <Link
              href={isSignedIn ? `/services/${service._id}` : "/sign-in"}
            />
          }
        >
          View Details
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
