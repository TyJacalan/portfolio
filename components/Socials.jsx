import Link from "next/link";
import { motion } from "framer-motion";

import { BsGithub } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";

const Socials = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{
        type: "tween",
        duration: 1,
        delay: 0.5,
      }}
      className="flex md:flex-col items-start justify-center gap-2 md:gap-4 p-4 text-vertical"
    >
      <Link
        href="https://github.com/TyJacalan"
        target="_blank"
        className="hover:tracking-wider hover:scale-105 transition-transform"
      >
        <BsGithub className="block md:hidden" />
        <span className="hidden md:block">Github</span>
      </Link>
      <Link
        href="https://www.linkedin.com/in/ty-j-2772281a4/"
        target="_blank"
        className="hover:tracking-wider hover:scale-105 transition-transform"
      >
        <BsLinkedin className="block md:hidden" />
        <span className="hidden md:block">LinkedIn</span>
      </Link>
    </motion.div>
  );
};

export default Socials;
