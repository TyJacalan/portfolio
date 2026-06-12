"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { GrowingLine } from "@/components/Common";
import {
  GeospatialInformation,
  Navbar,
  Technologies,
  Services,
  Socials,
} from "@/components";

import { 
  DescriptionSection,
  DetailsSection,
  NameSection,
  ServicesSection,
} from "@/components/Sections";

import FadeInLetters from "@/components/Animations/FadeInLetters";

const MobileHero = () => {
  return (
    <section
      id="hero"
      className="container mx-auto h-screen flex md:hidden items-center md:justify-center p-2 text-tertiary"
    >
      <div className="relative h-full w-full grid grid-cols-12 grid-rows-12">
        <GrowingLine variant="top" />
        <div className="relative col-span-9 row-span-6">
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
              className="absolute bottom-0 left-0 filter grayscale opacity-20"
            />
          </motion.div>
          <NameSection />
          <GrowingLine variant="right" delay={0.2} />
          <GrowingLine variant="left" />
        </div>
        <div className="relative col-span-3 row-span-6 h-full w-full flex flex-col items-center justify-center gap-12">
          <Navbar />
          <Socials />
          <GrowingLine variant="right" />
        </div>
        <div className="relative col-span-12 row-span-1 h-full w-full flex items-center">
          <Technologies />
          <GrowingLine variant="top" delay={0.4} duration={0.2} />
          <GrowingLine variant="left" delay={0.4} duration={0.2} />
          <GrowingLine variant="right" delay={0.8} duration={0.4} />
          <GrowingLine variant="bottom" delay={0.8} duration={0.4} />
        </div>
        <div className="relative col-span-12 row-span-5 h-full w-full flex flex-col justify-between gap-4 p-4">
          <DescriptionSection />
          <DetailsSection />
          <GrowingLine variant="left" delay={0.8} duration={0.2} />
          <GrowingLine variant="right" delay={1.2} duration={0.1} />
        </div>
        <GrowingLine variant="bottom" delay={0.4} duration={1} />
      </div>
    </section>
  )
}

export default MobileHero;
