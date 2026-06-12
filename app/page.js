import Hero from "@/components/Hero";
import MobileHero from "@/components/MobileHero";
import MobileServices from "@/components/MobileServices";

export default function Home() {
  return (
    <main className="h-full min-h-screen w-full min-w-[350px] container mx-auto flex flex-col items-center justify-center">
      <Hero />
      <MobileHero />
      <MobileServices />
    </main>
  );
}

