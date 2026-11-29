import Footer from "@/components/Footer";
import Navber from "@/components/Navber";
import React from "react";

const Rootlayout = ({ children }: LayoutProps<"/">) => {
  return (
    <div>
      <Navber />
      {children}
      <Footer />
    </div>
  );
};

export default Rootlayout;
