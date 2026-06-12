"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { GrowingLine } from "@/components/Common";
import ProjectItem from "@/components/Projects/ProjectItem";
import { projectsData } from "@/components/Projects/projectsData";

const Projects = () => {
  return (
    <section
      id="projects"
      className="container h-screen flex flex-col justify-center items-center gap-4 px-2"
    >
      <motion.div
        initial={{ opacity: 0, translateY: "-100%" }}
        whileInView={{ opacity: 1, translateY: 0 }}
        transition={{ duration: 1.2 }}
        className="w-full flex flex-row gap-2 items-end justify-start"
      >
        <span className="text-xl md:text-2xl text-muted">02 / </span>
        <h2 className="text-3xl md:text-6xl font-thin">Projects</h2>
      </motion.div>
      <div className="relative h-[70%] w-full grid grid-cols-12 grid-rows-12">
        <GrowingLine variant="top" />

        <div className="relative col-span-8 row-span-7 overflow-hidden">
          <ProjectItem project={projectsData.runnersverdict}>
            <motion.div
              initial={{ opacity: 0, translateY: "25%" }}
              whileInView={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
              className="relative flex h-full w-full justify-center"
            >
              <Image
                src={projectsData.runnersverdict.thumbnail}
                alt={projectsData.runnersverdict.title}
                height={360}
                width={500}
                className="object-cover hover:cursor-pointer hover:scale-105 transition-transform"
              />
            </motion.div>
          </ProjectItem>
          <GrowingLine variant="right" delay={0.8} duration={1.4} />
          <GrowingLine variant="bottom" delay={0.4} duration={1.8} />
        </div>

        <div className="relative col-span-4 row-span-4 overflow-hidden">
          <ProjectItem project={projectsData.eightybeforesixty}>
            <motion.div
              initial={{ opacity: 0, translateY: "-25%" }}
              whileInView={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
              className="flex h-full w-full items-center rounded-md overflow-hidden"
            >
              <Image
                src={projectsData.eightybeforesixty.thumbnail}
                alt={projectsData.eightybeforesixty.title}
                height={360}
                width={500}
                className="object-cover hover:cursor-pointer hover:scale-105 transition-transform"
              />
            </motion.div>
          </ProjectItem>
        </div>

        <div className="relative col-span-4 row-span-8 overflow-hidden">
          <ProjectItem project={projectsData.raceresults}>
            <motion.div
              initial={{ opacity: 0, translateY: "25%" }}
              whileInView={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
              className="flex h-full w-full items-center rounded-md overflow-hidden"
            >
              <Image
                src={projectsData.raceresults.thumbnail}
                alt={projectsData.raceresults.title}
                height={360}
                width={500}
                className="absolute bottom-0 lg:-bottom-[20%] xl:-bottom-[40%] 2xl:-bottom-[65%] object-cover hover:cursor-pointer hover:scale-105 transition-transform"
              />
            </motion.div>
          </ProjectItem>
          <GrowingLine variant="top" delay={1.2} duration={0.8} />
        </div>

        <div className="relative col-span-4 row-span-5 overflow-hidden">
          <ProjectItem project={projectsData.cebuasap}>
            <motion.div
              initial={{ opacity: 0, translateX: "-25%" }}
              whileInView={{ opacity: 1, translateX: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
              className="flex h-full w-full items-center rounded-md overflow-hidden"
            >
              <Image
                src={projectsData.cebuasap.thumbnail}
                alt={projectsData.cebuasap.title}
                height={360}
                width={500}
                className="object-cover hover:cursor-pointer hover:scale-105 transition-transform"
              />
            </motion.div>
          </ProjectItem>
          <GrowingLine variant="right" delay={1.2} duration={1.8} />
        </div>

        <div className="relative col-span-4 row-span-5 overflow-hidden">
          <ProjectItem project={projectsData.erp}>
            <motion.div
              initial={{ opacity: 0, translateY: "25%" }}
              whileInView={{ opacity: 1, translateY: 0 }}
              transition={{ delay: 2.2, duration: 0.8, ease: "easeInOut" }}
              className="flex h-full w-full items-center rounded-md overflow-hidden"
            >
              <Image
                src={projectsData.erp.thumbnail}
                alt={projectsData.erp.title}
                height={360}
                width={500}
                className="object-cover hover:cursor-pointer hover:scale-105 transition-transform"
              />
            </motion.div>
          </ProjectItem>
          <GrowingLine variant="right" delay={2} duration={1} />
        </div>

        <GrowingLine variant="left" />
        <GrowingLine variant="right" delay={1.2} duration={1.8} />
        <GrowingLine variant="bottom" delay={1.2} duration={1.8} />
      </div>
    </section>
  );
};

export default Projects;
