"use client";

import Link from "next/link";
import { Crown, Home, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "@/lib/auth-client";

const PaymentCancel = () => {
  // Vendors and customers go back to their own premium page.
  const { data: session } = useSession();
  const role = session?.user?.role || "customer";

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FFFBF7] px-4 py-16">
      <Card className="w-full max-w-lg border-[#EADFD3] text-center">
        <CardContent className="space-y-5 p-8">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F6EDE6]">
            <XCircle className="size-8 text-[#8B2E3F]" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#3F3330]">
              Payment cancelled
            </h1>
            <p className="text-sm text-[#7A6A62]">
              Your payment was cancelled and no money was taken. You can try
              again whenever you are ready.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              className="h-10 rounded-full bg-[#8B2E3F] px-6 text-white hover:bg-[#742535]"
              render={<Link href={`/dashboard/${role}/premium`} />}
            >
              <Crown className="size-4" />
              Try Again
            </Button>

            <Button
              variant="outline"
              className="h-10 rounded-full border-[#EADFD3] px-6 text-[#3F3330] hover:bg-[#F6EDE6]"
              render={<Link href="/" />}
            >
              <Home className="size-4" />
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default PaymentCancel;
