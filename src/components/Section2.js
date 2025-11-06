"use client";
import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";
 function Section2() {
  return (
   <motion.div className=" w-[40%] text-center grid grid-cols-1   gap-8  m-auto my-30" 
   initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 1, ease: "easeOut" }}>

           <div className="text-5xl  text-[#a9befa]">Iron Man</div>
            <div className="font-bold text-2xl">Genius, billionaire and philanthropist</div> 
            <p className="text-1xl ">lore lorem lorem lorem lorem lorem jxusxbkua kusdhcks kushciud kuzhaklc kusgcka kusgcka kusuyeis oiuchodc uchidos kuhcdlhxsi kiscg 
            </p>
            <div className="flex justify-between w-[80%] m-auto">
  
    <FaFacebookSquare className="w-7 h-7"/>
    <FaLinkedin className="w-7 h-7 "/>
    <FaYoutube className="w-7 h-7 " />
              </div>
            <img src="https://sketchok.com/images/articles/02-comics/002-superheroes/132/16.jpg" alt=" "  className="w-[150px] h-[150px] m-auto rounded-[100%]"/>
      </motion.div>
  )
}
export default Section2;