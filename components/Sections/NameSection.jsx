import FadeInLetters from "@/components/Animations/FadeInLetters";

const NameSection = () => {
  return (
    <div className="absolute top-5 md:bottom-5 left-5 w-full flex flex-col md:flex-row gap-8">
      <FadeInLetters
        className="font-thin text-7xl md:text-8xl xl:text-9xl"
        direction="top"
        distance={400}
      >
        Ty
      </FadeInLetters>
      <FadeInLetters
        className="font-thin text-7xl md:text-8xl xl:text-9xl"
        direction="left"
        distance={500}
      >
        Jacalan
      </FadeInLetters>
    </div>
  );
};

export default NameSection;
