import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Definition from "@/sections/Definition";
import Theorems from "@/sections/Theorems";
import Corollary from "@/sections/Corollary";
import References from "@/sections/References";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Definition />
        <Theorems />
        <Corollary />
        <References />
      </main>
      <Footer />
    </>
  );
}
