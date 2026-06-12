import React from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const textClassName = "absolute bottom-20 md:top-5 w-full flex justify-center";

  return (
    <div className="relative h-full w-full font-bitcount mx-2">
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className={`${textClassName} z-100`}
      >
        Projects
      </motion.div>
      {/*
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, y: 30 }}
        transition={{ delay: 1.2 }}
        className={`${textClassName} z-10`}
      >
        About
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 60 }}
        transition={{ delay: 1.4 }}
        className={`${textClassName} z-100`}
      >
        Projects
      </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 60 }}
        transition={{ delay: 1.4 }}
        className={`${textClassName} z-0`}
      >
        Services
      </motion.div>
      */}
    </div>
  );
};

export default Navbar;
