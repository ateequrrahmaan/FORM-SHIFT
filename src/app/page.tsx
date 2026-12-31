import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contact } from "@/components/sections/Contact";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { MagneticCursor } from "@/components/motion/MagneticCursor";
import { HeroScrollTransition } from "@/components/motion/HeroScrollTransition";
import { InteractiveMarquee } from "@/components/motion/InteractiveMarquee";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <MagneticCursor />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HeroScrollTransition />
        <Services />
        <InteractiveMarquee />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
