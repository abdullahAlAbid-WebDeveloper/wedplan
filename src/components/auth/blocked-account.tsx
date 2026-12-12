"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

// Shown instead of the dashboard when an admin has blocked this account.
const BlockedAccount = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFFBF7] px-4 py-16">
      <Card className="w-full max-w-lg border-[#EADFD3] text-center">
        <CardContent className="space-y-5 p-8">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#F6EDE6]">
            <ShieldAlert className="size-8 text-[#8B2E3F]" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#3F3330]">
              Your account is blocked
            </h1>
            <p className="text-sm text-[#7A6A62]">
              An admin has blocked this account, so you cannot use WedPlan right
              now. If you think this is a mistake, please contact our support
              team.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#8B2E3F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#742535]"
          >
            Back to home
          </Link>
        </CardContent>
      </Card>
    </main>
  );
};

export default BlockedAccount;
