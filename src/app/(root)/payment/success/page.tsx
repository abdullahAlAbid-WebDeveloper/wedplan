import { redirect } from "next/navigation";

import BlockedAccount from "@/components/auth/blocked-account";
import PaymentSuccess from "@/components/payment/payment-success";
import { getSessionUser } from "@/lib/session";

// Payment pages are private, so a visitor must sign in first.
const PaymentSuccessPage = async () => {
  const user = await getSessionUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.isBlocked) {
    return <BlockedAccount />;
  }

  return <PaymentSuccess />;
};

export default PaymentSuccessPage;
