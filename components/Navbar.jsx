import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const Navbar = () => {
  const textClassName =
    "absolute bottom-20 md:top-5 h-fit w-fit flex justify-center hover:translate-x-1 transition-all duration-300 bg-primary left-0 right-0 mx-auto";

  return (
    <div className="relative h-full w-full font-bitcount">
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className={`${textClassName} z-100`}
      >
        <Link href="#projects">Projects</Link>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 30 }}
        transition={{ delay: 1.4 }}
        className={`${textClassName} z-10`}
      >
        <Link href="#services">Services</Link>
      </motion.div>
      {/*
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, y: 60 }}
        transition={{ delay: 1.2 }}
        className={`${textClassName} z-0`}
      >
        <Link href="#about">About</Link>
      </motion.div>
      */}
    </div>
  );
};

export default Navbar;
