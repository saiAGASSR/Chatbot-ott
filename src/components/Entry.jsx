'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";
import Backgroundusage from "./animation/Backgroundusage";
import Navbar from "./Navbar";
import { ComplexNavbar } from "./Materialnavbar";
import Banners from "./Banners";
import Carousels from "./SpotlightCard/Carousels";

export default function Entry() {


  return (
<div className="relative   mx-auto w-full min-h-screen flex flex-col px-4 space-y-16 ">
    {/* <ComplexNavbar /> */}
    <Navbar />
    <Banners />
    <Carousels />


      
 </div>
  );
}
