import Hero from "@/components/Hero";
import Definition from "@/sections/Definition";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Journey from "@/sections/Journey";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Definition />
      <Projects />
      <Journey />
      <About />
      <Contact />
    </main>
  );
}
