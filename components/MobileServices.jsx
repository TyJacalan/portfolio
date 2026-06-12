"use client";

import { motion } from "framer-motion";

import { GrowingLine } from "@/components/Common";
import {
  GeospatialInformation,
  Services,
} from "@/components";

import { ServicesSection } from "@/components/Sections";

const MobileServices = () => {
  return (
    <section
      id="services"
      className="container mx-auto h-screen flex md:hidden items-center md:justify-center p-2 text-tertiary"
    >
      <div className="relative h-full w-full grid grid-cols-12 grid-rows-12">
        <GrowingLine variant="top" />
        <div className="relative col-span-12 row-span-1 p-4 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, translateY: "-100%" }}
            whileInView={{ opacity: 1, translateY: 0 }}
            transition={{ duration: 1.2 }}
            className="w-full flex flex-row gap-2 items-end justify-start"
          >
            <span className="text-xl md:text-2xl text-muted">01 / </span>
            <h2 className="text-3xl md:text-6xl font-thin">Services</h2>
          </motion.div>
        </div>
        <div className="relative col-span-12 row-span-4 p-4 overflow-hidden">
          <ServicesSection />
        </div>
        <div className="relative col-span-12 row-span-7 p-4 overflow-hidden">
          <GeospatialInformation />
          <GrowingLine variant="top" />
        </div>
        <GrowingLine variant="left" />
        <GrowingLine variant="right" />
        <GrowingLine variant="bottom" />
      </div>
    </section>
  )
}

export default MobileServices;
