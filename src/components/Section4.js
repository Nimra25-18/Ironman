"use client";
import React from 'react'
import { motion } from "framer-motion";

 function Section4() {
  return (
    <motion.div initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.7, type: "spring", stiffness: 80 }}>
     <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-[40px] ml-[250px] mt-[20px]">
        <div className="h-[380px] w-[100%] bg-white mt-[20px]"> <img src="https://assets-prd.ignimgs.com/2022/09/21/collage-maker-20-sep-2022-11-29-pm-1-1663730990588.jpg" alt=" "  className="w-[100%] h-[100%]"/></div>
        <div className="h-[380px] w-[100%] bg-white ml-[30px] mt-[20px]"><img src="https://wallpaperbat.com/img/886308-iron-man-hd-wallpaper-and-background.jpg" alt=" "  className="w-[100%] h-[100%]"/></div>
    </div>
     <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3  px-[40px] mt-[20px] ml-[250px]">
        <div className="h-[380px] w-[100%] bg-white mt-[20px]"><img src="https://i.pinimg.com/736x/66/b2/59/66b259c4143f5e813e653024dc19d435.jpg" alt=" "  className="w-[100%] h-[100%]"/></div>
        <div className="h-[380px] w-[100%] bg-white ml-[30px] mt-[20px]"><img src="https://i.pinimg.com/736x/2c/a8/62/2ca8627c920cff7d533d72b8a57c51b5.jpg" alt=" "  className="w-[100%] h-[100%]"/></div>
    </div>
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3  px-[40px] mt-[20px] ml-[250px]">
        <div className="h-[380px] w-[100%] bg-white mt-[20px]"><img src="https://i.pinimg.com/736x/4d/de/e1/4ddee1bfc1ec4f4bcada0ec05c8d17c2.jpg" alt=" "  className="w-[100%] h-[100%]"/></div>
        <div className="h-[380px] w-[100%] bg-white ml-[30px] mt-[20px]"><img src="https://images.immediate.co.uk/production/volatile/sites/3/2018/05/IRON-2008-d7a2706.jpg?quality=90&resize=800,534" alt=" "  className="w-[100%] h-[100%]"/></div>
    </div>
    </motion.div>
  )
}
export default Section4;