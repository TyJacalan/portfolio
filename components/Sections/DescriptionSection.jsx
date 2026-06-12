import { motion } from "framer-motion";

const DescriptionSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, translateY: "-25%" }}
      whileInView={{ opacity: 1, translateY: 0 }}
      transition={{
        delay: 0.4,
        ease: "easeInOut",
      }}
      className="md:absolute md:top-5 md:right-5 w-full md:w-[40%] flex flex-col gap-4"
    >
      <p className="text-sm">
        I craft premium, tailor-made, and secure websites for businesses and
        entrepreneurs designed to convert clients, boost revenue, and stand-out
        in an ever-competing market.
      </p>
    </motion.div>
  );
};


export default DescriptionSection;
