import type { Metadata } from "next";

import SignUpForm from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Sign Up | WedPlan",
  description: "Create your WedPlan account.",
};

const SignUpPage = () => {
  return <SignUpForm />;
};

export default SignUpPage;
