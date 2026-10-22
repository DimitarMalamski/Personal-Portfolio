import Hero from "@/components/Hero";
import Definition from "@/sections/Definition";
import Theorems from "@/sections/Theorems";
import About from "@/sections/About";
import Journey from "@/sections/Journey";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Definition />
      <Theorems />
      <Journey />
      <About />
      <Contact />
    </main>
  );
}
