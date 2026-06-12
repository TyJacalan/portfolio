import { motion } from "framer-motion";
import FadeInLetters from "@/components/Animations/FadeInLetters";

const DetailsSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      className="h-fit w-full flex md:flex-row items-center justify-start gap-1 border border-secondary md:px-2 overflow-hidden"
    >
      <FadeInLetters className="hidden md:block font-russo text-3xl xl:text-6xl uppercase">
        SAY HELLO!
      </FadeInLetters>
      <div className="flex flex-col p-1 justify-center text-xs xl:text-sm">
        <FadeInLetters className="font-roboto">
          tyrone.jacalan@pm.me
        </FadeInLetters>
        <FadeInLetters className="font-bitcount">
          &#43;63 &#40;976&#41; 204 2644
        </FadeInLetters>
      </div>
      <div className="h-full flex flex-row items-center justify-center gap-1">
        <div className="flex items-center justify-center h-full w-4 overflow-hidden">
          <div className="rotate-270 font-bold">
            <FadeInLetters
              direction="top"
              className="text-[0.35rem] xl:text-[0.5rem] uppercase"
            >
              DEVELOPING
            </FadeInLetters>
          </div>
        </div>
        <FadeInLetters className="font-russo text-4xl xl:text-7xl leading-0 uppercase">
          SINCE
        </FadeInLetters>
        <div className="flex flex-col -space-y-3 mt-1 xl:mt-2 font-bitcount text-xl xl:text-4xl">
          <FadeInLetters>20</FadeInLetters>
          <FadeInLetters>24</FadeInLetters>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailsSection;
