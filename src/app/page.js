import React from "react";
import Section1 from "../components/Section1";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section4 from "@/components/Section4";
function page() {
  return (
    <div className=" h-[100%] bg-[#03031a]">
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </div>
  );
}

export default page;
