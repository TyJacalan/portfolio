"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { GrowingLine } from "@/components/Common";
import {
  GeospatialInformation,
  Navbar,
  Technologies,
  Socials,
} from "@/components";

import { 
  DescriptionSection,
  DetailsSection,
  NameSection,
  ServicesSection,
} from "@/components/Sections";

const Hero = () => {
  const serviceDescriptions = {
    ideation:
      "I help you refine your concepts, map out functionality, and shape a clear product direction.",
    development:
      "Custom-designed, secure, and scalable websites built to fit your business goals.",
    consultation:
      "Technical guidance to help you choose the right tools, architecture, and long-term roadmap.",
    optimization:
      "Improving site performance, speed, user experience, and overall efficiency.",
    seo: "Strategies to improve search visibility, organic traffic, and long-term discoverability.",
  };

  return (
    <section
      id="hero"
      className="container h-screen min-w-[750px] hidden md:flex items-center md:justify-center px-2 text-tertiary"
    >
      <div className="relative h-[95%] w-full grid grid-cols-12 grid-rows-12">
        <GrowingLine variant="top" />
        <div className="relative col-span-6 sm:col-span-8 row-span-6 h-full w-full flex items-end p-4 gap-4 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Image
              src="/misc/contour-pattern.png"
              alt="contour pattern"
              height={500}
              width={414}
              loading="lazy"
              fetchPriority="low"
              className="absolute top-15 -right-40 rotate-300 filter grayscale opacity-20"
            />
          </motion.div>
          <NameSection />
          <GrowingLine variant="right" delay={0.2} />
          <GrowingLine variant="left" />
        </div>
        <div className="relative col-span-3 sm:col-span-2 row-span-6 h-full w-full flex justify-center">
          <Navbar />
          <GrowingLine variant="right" />
        </div>
        <div className="flex relative col-span-2 row-span-6 h-full w-full justify-center">
          <Socials />
          <GrowingLine variant="right" delay={0.4} duration={0.2} />
        </div>
        <div className="relative col-span-12 row-span-1 h-full w-full flex items-center">
          <Technologies />
          <GrowingLine variant="top" delay={0.4} duration={0.2} />
          <GrowingLine variant="left" delay={0.4} duration={0.2} />
          <GrowingLine variant="right" delay={0.8} duration={0.4} />
          <GrowingLine variant="bottom" delay={0.8} duration={0.4} />
        </div>
        <div className="relative col-span-8 row-span-5 h-full w-full flex flex-col justify-end p-4">
          <DescriptionSection />
          <ServicesSection />
          <DetailsSection />
          <GrowingLine variant="left" delay={0.8} duration={0.2} />
          <GrowingLine variant="right" delay={1.2} duration={0.1} />
        </div>
        <div className="relative col-span-4 row-span-5 h-full w-full flex justify-center overflow-hidden">
          <GeospatialInformation />
          <GrowingLine variant="right" delay={1.6} duration={0.2} />
        </div>
        <GrowingLine variant="bottom" delay={0.4} duration={1} />
      </div>
    </section>
  );
};

export default Hero;
