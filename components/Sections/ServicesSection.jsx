import { motion } from "framer-motion";

import { Services } from "@/components";

const ServicesSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.4 }}
      className="h-fit w-full flex flex-col"
    >
      <Services />
    </motion.div>
  );
};

export default ServicesSection;
