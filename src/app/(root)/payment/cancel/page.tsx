import { redirect } from "next/navigation";

import BlockedAccount from "@/components/auth/blocked-account";
import PaymentCancel from "@/components/payment/payment-cancel";
import { getSessionUser } from "@/lib/session";

// Payment pages are private, so a visitor must sign in first.
const PaymentCancelPage = async () => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.isBlocked) {
    return <BlockedAccount />;
  }

  return <PaymentCancel />;
};

export default PaymentCancelPage;
