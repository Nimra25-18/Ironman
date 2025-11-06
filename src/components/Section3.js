"use client";
import React from "react";
import Section3card from "./Section3card";
import { FaPencilRuler } from "react-icons/fa";
import { RiFirstAidKitFill } from "react-icons/ri";
import { MdOutlineSettingsSuggest } from "react-icons/md";
import { motion } from "framer-motion";
function Section3() {
  return (
    <motion.div initial={{ opacity: 0, y: 50 }}           
      whileInView={{ opacity: 1, y: 0 }}         
      viewport={{ once: false, amount: 0.4 }}    
      transition={{ duration: 0.8, ease: "easeOut" }}>
      <div className="ml-[80px] text-[20px] font-bold">Services 1 offer</div>
      <div className="m-[16px] pl-[66px] text-[15px]">
        Iron Man, also known as Tony Stark (Robert downey.jr), is a genius
        billionaire, inventor, and philanthropist in the Marvel Universe. After
        being injured and captured, he created a high-tech suit of armor to save
        his life and later used it to fight evil. As a founding member of the
        Avengers, he became a symbol of intelligence, courage, and sacrifice.
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-[40px] ">
        <Section3card
          icons={
            <FaPencilRuler className="w-[40px] h-[40px] m-auto mt-[35px]" />
          }
          title={"Dummy Text"}
          content={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit."
          }
          subtitle={" sub title"}
        />
        <Section3card
          icons={
            <RiFirstAidKitFill className="w-[40px] h-[40px] m-auto mt-[35px]" />
          }
          title={"Dummy Text"}
          content={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit."
          }
          subtitle={" sub title"}
        />
        <Section3card
          icons={
            <MdOutlineSettingsSuggest className="w-[40px] h-[40px] m-auto mt-[35px]" />
          }
          title={"Dummy Text"}
          content={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit."
          }
          subtitle={" Dummy Text"}
        />
      </div>
      <div className="ml-[80px] text-[20px] font-bold mt-[80px]">
        Services 1 offer
      </div>
      <div className="m-[16px] pl-[66px] text-[15px]">
        Iron Man, also known as Tony Stark (Robert downey.jr), is a genius
        billionaire, inventor, and philanthropist in the Marvel Universe. After
        being injured and captured, he created a high-tech suit of armor to save
        his life and later used it to fight evil. As a founding member of the
        Avengers, he became a symbol of intelligence, courage, and sacrifice.
      </div>
    </motion.div>
  );
}
export default Section3;
