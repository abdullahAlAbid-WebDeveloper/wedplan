import type { Metadata } from "next";

import SignInForm from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In | WedPlan",
  description: "Sign in to your WedPlan account.",
};

const SignInPage = () => {
  return <SignInForm />;
};

export default SignInPage;
