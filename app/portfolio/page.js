import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";

export const metadata = {
  title: "Portfolio | Ty Jacalan",
  description: "View my latest projects and work.",
};

export default function Home() {
  return (
    <main className="h-full min-w-[350px] container mx-auto flex flex-col items-center justify-between font-roboto">
      <Hero />
      <Projects />
    </main>
  );
}
