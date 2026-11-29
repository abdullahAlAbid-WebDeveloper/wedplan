import type { ReactNode } from "react";

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFFBF7] px-4 py-12">
      {children}
    </main>
  );
};

export default AuthLayout;
