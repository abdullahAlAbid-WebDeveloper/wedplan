"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  LayoutDashboard,
  Loader2,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSession } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import {
  clearPendingBooking,
  createBooking,
  getPendingBooking,
} from "@/lib/booking";

const PaymentSuccess = () => {
  // Session tells us which dashboard link to show.
  const { data: session } = useSession();
  const role = session?.user?.role || "customer";

  // "checking" -> "success" or "failed"
  const [status, setStatus] = useState("checking");
  const [message, setMessage] = useState("");

  // The booking that was waiting for this payment.
  const [bookingAdded, setBookingAdded] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  // Ask the backend to verify the Stripe payment when the page opens.
  useEffect(() => {
    async function verifyPayment() {
      const sessionId = new URLSearchParams(window.location.search).get(
        "session_id",
      );

      if (!sessionId) {
        setStatus("failed");
        setMessage("No payment session was found in this link.");
        return;
      }

      const result = await apiRequest(
        `/payments/verify-session?session_id=${sessionId}`,
      );

      if (!result.ok) {
        setStatus("failed");
        setMessage(
          result.data?.message ||
            "We could not confirm your payment. Please try again.",
        );
        return;
      }

      setStatus("success");

      // If the customer started a booking before paying, add it now.
      const pendingBooking = getPendingBooking();

      if (pendingBooking) {
        const bookingResult = await createBooking(pendingBooking);
        clearPendingBooking();

        if (bookingResult.ok) {
          setBookingAdded(true);
        } else {
          setBookingMessage(
            bookingResult.data?.message ||
              "Your booking could not be added. Please try again from the service page.",
          );
        }
      }
    }

    verifyPayment();
  }, []);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FFFBF7] px-4 py-16">
      <Card className="w-full max-w-lg border-[#EADFD3] text-center">
        <CardContent className="space-y-5 p-8">
          {status === "checking" && (
            <>
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F6EDE6]">
                <Loader2 className="size-8 animate-spin text-[#8B2E3F]" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-[#3F3330]">
                  Confirming your payment
                </h1>
                <p className="text-sm text-[#7A6A62]">
                  Please wait a few seconds. Do not close this page.
                </p>
              </div>
            </>
          )}

          {status === "success" && (
            <>
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-green-50">
                <CheckCircle2 className="size-8 text-green-600" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-[#3F3330]">
                  Payment successful
                </h1>
                <p className="text-sm text-[#7A6A62]">
                  Your premium plan is now active. You can start using all
                  premium features right away.
                </p>
              </div>

              <Badge className="bg-[#F6EDE6] text-[#8B2E3F] hover:bg-[#F6EDE6]">
                Premium activated
              </Badge>

              {bookingAdded && (
                <p className="rounded-lg border border-[#EADFD3] bg-[#F6EDE6] px-3 py-2 text-sm text-[#3F3330]">
                  Your booking request was added successfully. The vendor will
                  review it soon.
                </p>
              )}

              {bookingMessage && (
                <p className="rounded-lg border border-[#EADFD3] px-3 py-2 text-sm text-[#7A6A62]">
                  {bookingMessage}
                </p>
              )}
            </>
          )}

          {status === "failed" && (
            <>
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F6EDE6]">
                <XCircle className="size-8 text-[#8B2E3F]" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-[#3F3330]">
                  Payment not confirmed
                </h1>
                <p className="text-sm text-[#7A6A62]">{message}</p>
              </div>
            </>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button
              className="h-10 rounded-full bg-[#8B2E3F] px-6 text-white hover:bg-[#742535]"
              render={<Link href={`/dashboard/${role}`} />}
            >
              <LayoutDashboard className="size-4" />
              Go to Dashboard
            </Button>

            <Button
              variant="outline"
              className="h-10 rounded-full border-[#EADFD3] px-6 text-[#3F3330] hover:bg-[#F6EDE6]"
              render={<Link href="/services" />}
            >
              <CalendarCheck className="size-4" />
              Browse Services
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default PaymentSuccess;
