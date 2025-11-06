import React from "react";
import { FaPencilRuler } from "react-icons/fa";
import { RiFirstAidKitFill } from "react-icons/ri";
import { MdOutlineSettingsSuggest } from "react-icons/md";
export default function Section3card({ title, content, subtitle, icons }) {
  return (
    <div className="w-[85%] bg-white h-[330px] rounded-[10px] mt-[23px] justify-items-center  text-black ml-[30px]">
      <div>{icons}</div>
      <div className="m-auto mt-[29px] text-[16px]">{title}</div>
      <div className="text-[15px] mt-[16px] ml-[13px]">{content}</div>
      <div className="m-auto mt-[20px] text-[16px]">{subtitle}</div>
    </div>
  );
}




