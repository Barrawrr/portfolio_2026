import Hero from "@/app/components/sections/Hero";
import About from "@/app/components/sections/About";
import Skill from "@/app/components/sections/Skill";
import Work from "@/app/components/sections/Work";
import Contact from "@/app/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skill />
      <Work />
      <Contact />
    </main>
  );
}
